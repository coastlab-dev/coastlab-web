// Where Vault's iMessage clip bubbles send people.
//
// Bubbles link to https://coastlab.dev/clip#<clip details>. Every /clip address replaces itself
// with CLIP_TARGET at once: the generated clip.html and clip/index.html (vite.config.js, with and
// without JavaScript), the 404.html script for the other variants (vite.config.js) and the app
// (src/pages/Clip.jsx). Change this one value and all of them follow; rebuild to apply.
//
// AT LAUNCH: swap in Vault's App Store link (an absolute https:// URL). It doesn't exist yet.
// Until then: the waitlist, tagged so clip-bubble sign-ups show up in the sheet.
// Allowed: a site path starting with one "/", or an https:// URL. No quotes, spaces, < or >.
// The build fails on anything else.
export const CLIP_TARGET = '/vault/waitlist?utm_source=imessage&utm_medium=clip_bubble'

// The addresses that redirect: /clip, /clip/, /clip.html, /clip.html/, /clip/anything, any case.
// Not /clipboard or /clips.
export const CLIP_PATH = /^\/clip(\.html)?(\/.*)?$/i
