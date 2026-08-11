/**
 * Pre-generates every Cloudflare Images variant so no real visitor pays the
 * cold-generation cost (~1 s per image; warm hits are ~30 ms).
 *
 * Run after an upload, after changing a variant's settings, or after adding
 * images. Safe to re-run — warm entries just return fast.
 *
 *   node warm-cache.mjs [--concurrency=24]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const urls = JSON.parse(fs.readFileSync(path.join(HERE, 'cloudflare-urls.json'), 'utf8'));
const CONC = Number(process.argv.find(a => a.startsWith('--concurrency='))?.split('=')[1] || 24);

// The React app requests 'web'; the pano player requests 'orig'. Warm each
// image on the variant it will actually be fetched with.
const targets = [];
for (const info of Object.values(urls.images)) {
  const variant = info.cfId.startsWith('pano/') ? 'orig' : 'web';
  targets.push(`https://imagedelivery.net/${urls.accountHash}/${info.cfId}/${variant}`);
}

// Browsers negotiate content, so warm the modern format too — a cached JPEG
// does not make the AVIF/WebP rendition warm.
const ACCEPTS = [
  { 'Accept': 'image/avif,image/webp,image/*,*/*;q=0.8', 'User-Agent': 'Mozilla/5.0 Chrome/131' },
];

console.log(`warming ${targets.length} images x ${ACCEPTS.length} format(s), concurrency ${CONC}`);
const started = Date.now();
let done = 0, failed = 0, bytes = 0;
const iter = targets[Symbol.iterator]();

async function worker() {
  for (const url of iter) {
    for (const headers of ACCEPTS) {
      try {
        const r = await fetch(url, { headers });
        const b = await r.arrayBuffer();
        if (r.status === 200) bytes += b.byteLength; else failed++;
      } catch { failed++; }
    }
    done++;
    if (done % 100 === 0 || done === targets.length) {
      const el = (Date.now() - started) / 1000;
      process.stdout.write(`\r  ${done}/${targets.length}  ${(done / el).toFixed(0)}/s  ` +
        `fail:${failed}  ETA ${Math.round((targets.length - done) / (done / el))}s   `);
    }
  }
}

await Promise.all(Array.from({ length: CONC }, worker));
const el = (Date.now() - started) / 1000;
console.log(`\n\nwarmed ${done} images in ${el.toFixed(0)}s   failed ${failed}   ${(bytes / 1048576).toFixed(0)} MB pulled`);
