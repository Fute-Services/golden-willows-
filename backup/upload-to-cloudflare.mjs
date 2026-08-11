/**
 * Uploads every image in backup/ to Cloudflare Images using custom path IDs
 * that mirror the folder structure, so delivery URLs stay human-readable:
 *
 *   backup/assets/orchid/typical/orchid-tower-plan.jpg
 *     -> https://imagedelivery.net/<hash>/assets/orchid/typical/orchid-tower-plan/orig
 *
 * Resumable: progress is checkpointed after every file, so a crash or Ctrl-C
 * costs you nothing. Re-running skips whatever already landed.
 *
 *   CF_ACCOUNT_ID=xxx CF_API_TOKEN=yyy node upload-to-cloudflare.mjs
 *
 * Flags:  --dry-run       plan only, no network writes
 *         --only=<prefix> upload just one subtree (e.g. --only=assets)
 *         --concurrency=N default 6
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

// backup/.env, if present, fills in anything not already in the environment
const ENV_FILE = path.join(HERE, '.env');
if (fs.existsSync(ENV_FILE)) {
  for (const line of fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/i);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
}

const ACCOUNT = process.env.CF_ACCOUNT_ID;
const TOKEN = process.env.CF_API_TOKEN;
const API = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/images/v1`;

const arg = (k, d) => {
  const m = process.argv.find(a => a.startsWith(`--${k}=`));
  return m ? m.split('=').slice(1).join('=') : d;
};
const DRY = process.argv.includes('--dry-run');
const ONLY = arg('only', '');
const CONCURRENCY = Number(arg('concurrency', 6));
const VARIANT = arg('variant', 'orig');

if (!DRY && (!ACCOUNT || !TOKEN)) {
  console.error('Missing CF_ACCOUNT_ID / CF_API_TOKEN.\n' +
    'Set them in backup/.env (see .env.example) or export them, then re-run.');
  process.exit(1);
}

const MANIFEST = path.join(HERE, 'manifest.json');
const PROGRESS = path.join(HERE, '.upload-progress.json');
const URLS = path.join(HERE, 'cloudflare-urls.json');

const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
let queue = manifest.entries.filter(e => e.upload);
if (ONLY) queue = queue.filter(e => e.dest.startsWith(ONLY));

const progress = fs.existsSync(PROGRESS) ? JSON.parse(fs.readFileSync(PROGRESS, 'utf8')) : { done: {}, failed: {} };
const save = () => fs.writeFileSync(PROGRESS, JSON.stringify(progress, null, 1));

const todo = queue.filter(e => !progress.done[e.cfId]);
const totalBytes = todo.reduce((a, e) => a + e.size, 0);

console.log(`queue      ${queue.length} files`);
console.log(`already up ${queue.length - todo.length}`);
console.log(`to upload  ${todo.length} files, ${(totalBytes / 1048576).toFixed(1)} MB`);
console.log(`variant    ${VARIANT}   concurrency ${CONCURRENCY}${DRY ? '   [DRY RUN]' : ''}`);
if (!todo.length) { console.log('\nnothing to do.'); writeUrls(); process.exit(0); }
if (DRY) {
  todo.slice(0, 10).forEach(e => console.log('  would upload', e.cfId));
  console.log(`  ... and ${Math.max(0, todo.length - 10)} more`);
  process.exit(0);
}

/** Creates a variant that never resizes — critical for the pano tiles, which
 *  must stay pixel-exact or visible seams appear between them. */
async function ensureVariant() {
  const r = await fetch(`${API}/variants`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: VARIANT,
      options: { fit: 'scale-down', width: 12000, height: 12000, metadata: 'none' },
      neverRequireSignedURLs: true,
    }),
  });
  const j = await r.json().catch(() => ({}));
  if (j.success) return console.log(`variant '${VARIANT}' created (scale-down 12000px = no resize)`);
  const exists = (j.errors || []).some(e => /exist/i.test(e.message || ''));
  if (exists) return console.log(`variant '${VARIANT}' already exists`);
  console.warn(`could not create variant '${VARIANT}':`, JSON.stringify(j.errors || j));
  console.warn(`falling back to the built-in 'public' variant`);
}

let accountHash = progress.accountHash || null;
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function uploadOne(entry, attempt = 1) {
  const abs = path.join(HERE, entry.dest);
  const form = new FormData();
  form.append('file', new Blob([fs.readFileSync(abs)]), path.basename(entry.dest));
  form.append('id', entry.cfId);
  form.append('requireSignedURLs', 'false');
  form.append('metadata', JSON.stringify({ src: entry.src }));

  let res, body;
  try {
    res = await fetch(API, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: form });
    body = await res.json();
  } catch (err) {
    if (attempt <= 5) { await sleep(1000 * 2 ** attempt); return uploadOne(entry, attempt + 1); }
    return { ok: false, error: 'network: ' + err.message };
  }

  if (body.success) {
    const hash = body.result?.variants?.[0]?.match(/imagedelivery\.net\/([^/]+)\//)?.[1];
    if (hash && !accountHash) { accountHash = hash; progress.accountHash = hash; }
    return { ok: true };
  }

  const errs = body.errors || [];
  // 5455 = an image with this ID already exists -> treat as success (idempotent resume)
  if (errs.some(e => e.code === 5455 || /already exists/i.test(e.message || ''))) return { ok: true, dup: true };
  if (res.status === 429 || errs.some(e => e.code === 971)) {
    if (attempt <= 8) { await sleep(Math.min(60000, 2000 * 2 ** attempt)); return uploadOne(entry, attempt + 1); }
  }
  if (res.status >= 500 && attempt <= 5) { await sleep(1000 * 2 ** attempt); return uploadOne(entry, attempt + 1); }
  return { ok: false, error: `${res.status} ${JSON.stringify(errs)}` };
}

function writeUrls() {
  const hash = accountHash || progress.accountHash;
  const out = {
    accountHash: hash,
    variant: VARIANT,
    base: hash ? `https://imagedelivery.net/${hash}` : null,
    generated: new Date().toISOString(),
    images: {},
  };
  for (const e of manifest.entries) {
    if (!e.upload) continue;
    if (!progress.done[e.cfId]) continue;
    out.images[e.src] = {
      cfId: e.cfId,
      url: hash ? `https://imagedelivery.net/${hash}/${e.cfId}/${VARIANT}` : null,
      backup: e.dest,
    };
  }
  fs.writeFileSync(URLS, JSON.stringify(out, null, 2));
  console.log(`\nwrote cloudflare-urls.json  (${Object.keys(out.images).length} URLs)`);
}

await ensureVariant();

let done = 0, failed = 0, bytes = 0;
const started = Date.now();
const iter = todo[Symbol.iterator]();

async function worker() {
  for (const entry of iter) {
    const r = await uploadOne(entry);
    if (r.ok) {
      progress.done[entry.cfId] = 1;
      delete progress.failed[entry.cfId];
      done++; bytes += entry.size;
    } else {
      progress.failed[entry.cfId] = r.error;
      failed++;
      console.error(`  FAIL ${entry.cfId}\n       ${r.error}`);
    }
    if ((done + failed) % 25 === 0 || done + failed === todo.length) {
      save();
      const el = (Date.now() - started) / 1000;
      const pct = ((done + failed) / todo.length * 100).toFixed(1);
      const eta = el / Math.max(1, done + failed) * (todo.length - done - failed);
      process.stdout.write(`\r  ${pct}%  ${done + failed}/${todo.length}  ok:${done} fail:${failed}  ` +
        `${(bytes / 1048576).toFixed(0)}MB  ${(bytes / 1048576 / el).toFixed(1)}MB/s  ETA ${Math.round(eta)}s   `);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));
save();
console.log(`\n\nuploaded ${done}   failed ${failed}   in ${((Date.now() - started) / 1000).toFixed(0)}s`);
writeUrls();

if (failed) {
  console.log(`\n${failed} failed — re-run the same command to retry only those.`);
  process.exit(1);
}
