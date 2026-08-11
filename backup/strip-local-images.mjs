/**
 * Deletes from main/ every image that now lives on Cloudflare. Run this only
 * after `npm run build` has passed against the rewritten code — backup/ holds
 * the full copy of everything removed here, so nothing is lost either way.
 *
 * The pano player's four code files (index.html, pano.xml, pano2vr_player.js,
 * skin.js) stay put — only the 574 MB of tiles/skin/media artwork leaves.
 *
 *   node strip-local-images.mjs [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MAIN = path.resolve(HERE, '..', 'main');
const DRY = process.argv.includes('--dry-run');

const manifest = JSON.parse(fs.readFileSync(path.join(HERE, 'manifest.json'), 'utf8'));

// Verify the backup really holds each file before deleting the original.
let missing = 0;
for (const e of manifest.entries) {
  if (!fs.existsSync(path.join(HERE, e.dest))) { console.error('  backup MISSING:', e.dest); missing++; }
}
if (missing) { console.error(`\n${missing} file(s) absent from backup/ — refusing to delete anything.`); process.exit(1); }
console.log(`backup verified: all ${manifest.entries.length} images present`);

let removed = 0, bytes = 0;
for (const e of manifest.entries) {
  const abs = path.join(MAIN, e.src);
  if (!fs.existsSync(abs)) continue;
  bytes += fs.statSync(abs).size;
  if (!DRY) fs.unlinkSync(abs);
  removed++;
}

// prune directories left empty by the deletions
const prune = dir => {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true }))
    if (e.isDirectory()) prune(path.join(dir, e.name));
  if (fs.readdirSync(dir).length === 0 && !DRY) fs.rmdirSync(dir);
};
prune(path.join(MAIN, 'src', 'assets'));
prune(path.join(MAIN, 'public', 'pano'));

console.log(`${DRY ? '[dry] ' : ''}removed ${removed} images, freed ${(bytes / 1048576).toFixed(1)} MB from main/`);
const left = path.join(MAIN, 'public', 'pano', 'pano1');
if (fs.existsSync(left)) console.log('pano code files kept:', fs.readdirSync(left).join(', '));
