import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { BRAND, iconSvg, themeVars } from './src/brand/brand.ts'

/** Builds the page head, manifest and icon from src/brand/brand.ts. */
function brand(single: boolean): Plugin {
  const title = `${BRAND.name.en} · ${BRAND.name.ar}`
  const icon = iconSvg()
  const manifest = JSON.stringify({
    name: title,
    short_name: BRAND.name.en,
    description: BRAND.description,
    start_url: './',
    scope: './',
    display: 'standalone',
    orientation: 'any',
    background_color: BRAND.colors.bg,
    theme_color: BRAND.colors.bg,
    icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
  })
  const vars = Object.entries(themeVars())
    .map(([k, v]) => `${k}:${v}`)
    .join(';')
  return {
    name: 'brand',
    transformIndexHtml: () => [
      { tag: 'title', children: title, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'description', content: BRAND.description }, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'claude:search', content: `${BRAND.description} Teams pick categories and take turns on a 200/400/600 point board with maps, flags, landmark silhouettes, picture puzzles, charades sent to a phone by QR code and trivia. A Jeopardy-style game night (sahra).` }, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'theme-color', content: BRAND.colors.bg }, injectTo: 'head' },
      { tag: 'style', children: `:root{${vars}}`, injectTo: 'head' },
      single
        ? { tag: 'link', attrs: { rel: 'icon', href: `data:image/svg+xml,${encodeURIComponent(icon)}` }, injectTo: 'head' }
        : { tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', href: './icon.svg' }, injectTo: 'head' },
      ...(single ? [] : [{ tag: 'link', attrs: { rel: 'manifest', href: './manifest.webmanifest' }, injectTo: 'head' as const }]),
    ],
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.endsWith('/icon.svg')) return res.setHeader('Content-Type', 'image/svg+xml'), res.end(icon)
        if (req.url?.endsWith('/manifest.webmanifest')) return res.setHeader('Content-Type', 'application/manifest+json'), res.end(manifest)
        next()
      })
    },
    generateBundle() {
      if (single) return
      this.emitFile({ type: 'asset', fileName: 'icon.svg', source: icon })
      this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: manifest })
    },
  }
}

// `npm run build` makes a normal static site in dist/ (deploy anywhere).
// `npm run build:single` makes one self-contained HTML file in dist-single/.
export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    base: './',
    plugins: [react(), brand(single), ...(single ? [viteSingleFile()] : [])],
    build: single ? { outDir: 'dist-single', copyPublicDir: false } : {},
  }
})
