# backup/ — every image, plus the tooling that put them on Cloudflare

This folder is the source of truth for the project's artwork. `main/` no longer
contains a single image file; it fetches everything from Cloudflare Images.

## Layout

```
backup/
├── assets/        430 images that used to live in src/assets/  (normalized names)
├── pano/          the Pano2VR tour's artwork
│   ├── tiles/     1862 tiles — names left EXACTLY as generated (see below)
│   ├── images/    23 skin images — names left exactly as generated
│   ├── media/     1 hotspot image
│   └── _unreferenced/  13 Pano2VR source exports, 200 MB, NOT uploaded
├── site/          logo-1.png, logo-2.png, vite.svg
├── _originals/    the 4 oversized PNGs before WebP conversion
├── manifest.json      original path -> backup path -> Cloudflare ID, for all 2332
├── cloudflare-urls.json   original path -> live delivery URL, for all 2319 uploaded
└── .env           CF_ACCOUNT_ID + CF_API_TOKEN  (gitignored)
```

## Delivery URLs

```
https://imagedelivery.net/P8tnuaA1tzTsMrrU-cVoNg/<custom-id>/orig
```

The custom ID mirrors the folder layout above, so URLs stay readable:

```
assets/orchid/typical/orchid-tower-plan          -> .../assets/orchid/typical/orchid-tower-plan/orig
pano/tiles/node2/cf_0/l_3/c_2/tile_5             -> .../pano/tiles/node2/cf_0/l_3/c_2/tile_5/orig
```

### Why the `orig` variant

Cloudflare Images serves through named variants, and the built-in `public`
variant resizes. Panorama tiles must stay pixel-exact or visible seams appear
between them, so `orig` is defined as `fit=scale-down, 12000x12000` — larger
than anything here, so nothing is ever resized. Verified: tiles come back
byte-identical to the originals.

Cloudflare still re-encodes and content-negotiates the photographic assets,
which is why a 207 KB JPEG is delivered as 37 KB, and as WebP/AVIF to browsers
that accept them.

## What was changed and why

- **419 files renamed.** `Jasmine  2D_static_1(unit1).jpg` →
  `jasmine-2d-static-1-unit-1.jpg`; `iris_floor_t.png.jpg` → `iris-floor-t.jpg`.
  Zero collisions.
- **Tiles and skin images were deliberately NOT renamed.** `pano.xml` builds
  tile URLs from the pattern `cf_%c/l_%l/c_%x/tile_%y` and `skin.js` references
  skin images by exact literal name. Renaming them would break the tour.
- **4 PNGs exceeded Cloudflare's 10 MB hosted-image cap** and were converted to
  WebP at q88 (13.26 MB → 1.18 MB, no visible loss). Originals in `_originals/`.
- **13 files in `pano/_unreferenced/` were not uploaded.** They are Pano2VR
  source exports (31–56 MB each), referenced by neither `pano.xml` nor
  `skin.js`, and every one exceeds the 10 MB cap.
- **The entrance page was switched off `futeservices.com`** onto the
  self-hosted tour at `/pano/pano1/index.html`.

Result: `npm run build` output went from **1.1 GB to 4.6 MB**, build time from
37 s to 13 s.

## Scripts

| Script | What it does |
|---|---|
| `upload-to-cloudflare.mjs` | Uploads everything with `upload: true` in the manifest. Resumable — progress is checkpointed after every file, and re-running retries only what failed. `--dry-run`, `--only=<prefix>`, `--concurrency=N`. |
| `rewrite-code.mjs` | Regenerates `main/src/cdn/images.ts` and rewrites every image reference in the codebase. `--dry-run` to preview. |
| `strip-local-images.mjs` | Deletes from `main/` every image present in `backup/`. Refuses to run if any file is missing from the backup. |

### Adding a new image later

1. Drop it into the right folder under `backup/`.
2. Add an entry to `manifest.json` (`src`, `dest`, `cfId`, `size`, `upload: true`).
3. `node upload-to-cloudflare.mjs` — already-uploaded files are skipped.
4. Add an export to `main/src/cdn/images.ts`, or re-run `rewrite-code.mjs`.

### Moving to a different Cloudflare account

Change `CDN_BASE` and `VARIANT` at the top of `main/src/cdn/images.ts`, and the
base URL in `pano.xml` / `skin.js`. Every image URL is derived from those.

## Cost

At current rates ($5 / 100k images stored / month, $1 / 100k delivered):
2319 images stored ≈ **$0.12/month**. Delivery scales with traffic — a
full-zoom pano session pulls a few hundred tiles, so budget a few dollars a
month at moderate volume.
