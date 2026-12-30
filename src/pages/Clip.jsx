import { useEffect } from 'react'
import { CLIP_TARGET } from '../clipRedirect'

// Vault clip bubbles: coastlab.dev/clip#<clip details> goes straight to CLIP_TARGET (src/clipRedirect.js).
// Normally the visitor never gets here: dist/clip.html, dist/clip/index.html and the script at the top
// of dist/404.html (all from vite.config.js) leave before the app starts. This covers the rest: the
// dev server, and the app starting anyway before that navigation lands.
// The target is fixed. Nothing here reads location.hash or location.search, so the clip's details
// (in the fragment) and any ?query are never carried on, shown, logged or sent.
export default function Clip() {
  useEffect(() => {
    const m = document.createElement('meta')
    m.name = 'referrer'
    m.content = 'no-referrer'
    document.head.appendChild(m)
    window.location.replace(CLIP_TARGET)
  }, [])
  return (
    <p style={{ padding: 24 }}>
      <a href={CLIP_TARGET} rel="noreferrer">
        Continue to Vault
      </a>
    </p>
  )
}
