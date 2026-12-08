import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Client-side routes from src/App.jsx. Keep this list in sync when adding pages.
// Nested routes (vault/waitlist) become dist/vault/waitlist.html. 'vault/index'
// and 'vault/waitlist/index' make /vault/ and /vault/waitlist/ (trailing slash)
// load too: GitHub Pages serves a slash URL only from <folder>/index.html.
// 'waitlist' is the old address; the app redirects it to /vault/waitlist.
// 'clip' and 'clip/index' are where Vault's iMessage clip bubbles land (/clip#share=…).
const routes = ['vault', 'vault/index', 'vault/waitlist', 'vault/waitlist/index', 'support', 'privacy', 'terms', 'waitlist', 'clip', 'clip/index']

// Per-route <head> overrides, so links shared in iMessage / TikTok / Instagram
// preview with the right title, text and image. Crawlers don't run JS, so the
// tags must be in the HTML file itself.
const waitlistMeta = {
  title: 'Vault — join the waitlist',
  description: "Your group chat's inside jokes, saved. Save clips, send them back in one tap in iMessage, and share a vault with the crew.",
  image: 'https://coastlab.dev/brand/vault/og-waitlist.png',
  url: 'https://coastlab.dev/vault/waitlist',
}
// /vault: title and description only (no og:image yet), matching Vault.jsx.
const vaultMeta = {
  title: 'Vault: save and send the sounds your group chat quotes',
  description: 'Save the clips your friends can’t stop quoting and send them back in one tap, without leaving iMessage. No account, just your iCloud.',
  url: 'https://coastlab.dev/vault',
}
// /clip: Vault's clip-bubble fallback, kept out of search results. The clip's details are in
// the # fragment, which the server never sees, so these tags are the same for every clip.
const clipMeta = {
  title: 'Someone sent you a Vault clip',
  description: 'Vault is an iMessage app for saving the clips your group chat keeps quoting and sending them back in one tap.',
  url: 'https://coastlab.dev/clip',
  noindex: true,
}
const routeMeta = {
  vault: vaultMeta,
  'vault/index': vaultMeta,
  'vault/waitlist': waitlistMeta,
  'vault/waitlist/index': waitlistMeta,
  waitlist: waitlistMeta,
  clip: clipMeta,
  'clip/index': clipMeta,
}

function withMeta(html, m) {
  const esc = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const tags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.image && `<meta property="og:image" content="${esc(m.image)}" />`,
    `<meta property="og:url" content="${esc(m.url)}" />`,
    m.image && `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="canonical" href="${esc(m.url)}" />`,
    `<meta name="theme-color" content="#050507" />`,
    m.noindex && `<meta name="robots" content="noindex" />`,
  ].filter(Boolean).join('\n    ')
  return html
    .replace(/<title>.*?<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(m.description)}" />`)
    .replace('</head>', `    ${tags}\n  </head>`)
}

// GitHub Pages only serves real files, so a direct visit to /privacy would 404.
// Emit a copy of index.html per route (GitHub Pages serves /privacy from
// privacy.html with a 200), plus 404.html so unknown paths still load the app
// and render the NotFound page.
function githubPagesRoutes() {
  let outDir
  return {
    name: 'github-pages-routes',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = resolve(outDir, 'index.html')
      for (const route of [...routes, '404']) {
        const out = resolve(outDir, `${route}.html`)
        mkdirSync(dirname(out), { recursive: true })
        if (routeMeta[route]) writeFileSync(out, withMeta(readFileSync(index, 'utf8'), routeMeta[route]))
        else copyFileSync(index, out)
      }
    },
  }
}

export default defineConfig({
  // Served from the root of the custom domain coastlab.dev, not a repo subpath
  base: '/',
  plugins: [react(), githubPagesRoutes()],
})
