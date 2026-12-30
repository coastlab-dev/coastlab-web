import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { CLIP_TARGET, CLIP_PATH } from './src/clipRedirect.js'

// Client-side routes from src/App.jsx. Keep this list in sync when adding pages.
// Nested routes (vault/waitlist) become dist/vault/waitlist.html. 'vault/index'
// and 'vault/waitlist/index' make /vault/ and /vault/waitlist/ (trailing slash)
// load too: GitHub Pages serves a slash URL only from <folder>/index.html.
// 'join' and 'join/index' do the same for shared vault invites (/join#t=…&z=…).
// 'waitlist' is the old address; the app redirects it to /vault/waitlist.
// /clip is not here: clipRedirect() below writes its own small redirect files.
const routes = ['vault', 'vault/index', 'vault/waitlist', 'vault/waitlist/index', 'support', 'privacy', 'terms', 'waitlist', 'join', 'join/index']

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
// /join: a private invite, so search engines must not list it.
const joinMeta = {
  title: 'You’re invited to a shared vault',
  description: 'Vault is an iMessage app for saving the clips your group chat keeps quoting and sending them back in one tap.',
  url: 'https://coastlab.dev/join',
  noindex: true,
}
const routeMeta = {
  vault: vaultMeta,
  'vault/index': vaultMeta,
  'vault/waitlist': waitlistMeta,
  'vault/waitlist/index': waitlistMeta,
  waitlist: waitlistMeta,
  join: joinMeta,
  'join/index': joinMeta,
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
    m.noindex && `<meta name="robots" content="noindex" />`,
    `<meta name="theme-color" content="#050507" />`,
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

// Vault's iMessage clip bubbles link to https://coastlab.dev/clip#<clip details>. Every /clip address
// replaces itself with CLIP_TARGET (src/clipRedirect.js), a fixed URL, so the # fragment and any
// ?query are never read and never carried on. No HTTP redirect: browsers copy the fragment onto an
// HTTP redirect's target, and GitHub Pages can't send one anyway.
//
// dist/clip.html (/clip, /clip.html) and dist/clip/index.html (/clip/, /clip/index.html) are small
// standalone pages, not the app: no app code, fonts or other requests. With JavaScript,
// location.replace leaves at once. Without it, the meta refresh does. Both replace the history
// entry, so Back skips /clip instead of looping. The link is the last resort. no-referrer keeps the
// /clip address (and its ?query) out of the next page's Referer header and document.referrer.
//
// Other variants (/Clip, /clip/x, /clip.html/) get GitHub Pages' 404.html, the app shell. A script at
// the top of its <head> does the same replace, so those need JavaScript. 404.html is no-referrer too.
function clipRedirect() {
  if (!/^(\/(?!\/)|https:\/\/[^/])[^\s"'<>\\]*$/.test(CLIP_TARGET)) {
    throw new Error(`src/clipRedirect.js: CLIP_TARGET must be a site path or an https:// URL: ${CLIP_TARGET}`)
  }
  const attr = CLIP_TARGET.replace(/&/g, '&amp;')
  const js = JSON.stringify(CLIP_TARGET)
  const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="referrer" content="no-referrer" />
    <meta name="robots" content="noindex" />
    <script>location.replace(${js})</script>
    <meta http-equiv="refresh" content="0; url='${attr}'" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vault</title>
  </head>
  <body>
    <p><a href="${attr}" rel="noreferrer">Continue to Vault</a></p>
  </body>
</html>
`
  // no-referrer for every 404, so even its own CSS and JS requests don't repeat the address.
  const notFoundHead = `<meta name="referrer" content="no-referrer" />
    <script>if (${CLIP_PATH}.test(location.pathname)) location.replace(${js})</script>`
  let outDir
  return {
    name: 'clip-redirect',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    // 'post' so this runs after githubPagesRoutes() has written 404.html.
    closeBundle: { order: 'post', sequential: true, handler() {
      for (const file of ['clip.html', 'clip/index.html']) {
        const out = resolve(outDir, file)
        mkdirSync(dirname(out), { recursive: true })
        writeFileSync(out, page)
      }
      const notFound = resolve(outDir, '404.html')
      const html = readFileSync(notFound, 'utf8')
      if (!html.includes('<meta charset="UTF-8" />')) throw new Error('clip-redirect: 404.html has no charset meta to follow')
      writeFileSync(notFound, html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${notFoundHead}`))
    } },
  }
}

export default defineConfig({
  // Served from the root of the custom domain coastlab.dev, not a repo subpath
  base: '/',
  plugins: [react(), githubPagesRoutes(), clipRedirect()],
})
