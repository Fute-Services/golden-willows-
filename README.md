# Golden Willows

Hiranandani Golden Willows — React + TypeScript + Vite site with an embedded
Pano2VR 360° tour.

**Live:** https://golden-willows-two.vercel.app

## Layout

```
.
├── main/      the application (this is the Vercel root directory)
└── backup/    image manifests + the Cloudflare upload/rewrite tooling
```

## Running it

```bash
cd main
npm install
npm run dev      # dev server
npm run build    # production build -> main/dist
npm run preview  # serve the built output
```

## Where the images are

Not in this repo. All 2319 images live on **Cloudflare Images** and are served
from `https://imagedelivery.net/P8tnuaA1tzTsMrrU-cVoNg/…`.

- The React app imports URLs from `main/src/cdn/images.ts` — a generated module
  with one named export per image, all derived from a single `CDN_BASE` and
  `VARIANT`. Change those two constants to repoint the entire site.
- The 360° tour builds its tile URLs from a pattern in
  `main/public/pano/pano1/pano.xml`, and its skin images from `skin.js`.

Two variants are in play:

| Variant | Used by | Why |
|---|---|---|
| `web` | every image the React app renders | caps the long edge at 1920px — the originals are 3000–5000px, which cost ~165 KB per image instead of ~90 KB |
| `orig` | the 1862 pano tiles + skin images | `scale-down 12000px`, i.e. never resized. Tiles must stay pixel-exact or visible seams appear between them |

The local master copy of every image is in `backup/` (gitignored, 1.3 GB) along
with `manifest.json` and `cloudflare-urls.json`, which are tracked. See
[backup/README.md](backup/README.md) for the tooling and for how to add images.

This layout took the production build from **1.1 GB to 4.6 MB**.

## Deployment

Vercel project `futeservices/golden-willows`, connected to this repo and
deploying `main` on every push.

**Root Directory is set to `main`** in the project settings — the repo root
holds both `main/` and `backup/`, so without it Vercel would look for
`package.json` at the top level and the build would fail.

The rest of the config lives in `main/vercel.json`: SPA rewrites so client-side
routes survive a refresh (the `_redirects` file in `public/` is Netlify-only and
Vercel ignores it), plus long cache headers on the hashed build assets.
