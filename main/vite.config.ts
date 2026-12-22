import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Offline build (Fortune City offline app): VITE_MEDIA_BASE is set, so the favicon comes from the
// downloaded image copy instead of Cloudflare Images. Normal builds are unchanged.
const MEDIA_BASE = process.env.VITE_MEDIA_BASE || ''
const offlineFavicon = {
  name: 'offline-favicon',
  transformIndexHtml: (html: string) =>
    MEDIA_BASE
      ? html.replace(
          'https://imagedelivery.net/P8tnuaA1tzTsMrrU-cVoNg/site/vite/orig',
          `${MEDIA_BASE}/images/golden-willows/public/vite.svg`,
        )
      : html,
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), offlineFavicon],
})
