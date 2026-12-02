import { WAITLIST } from '../config'

export function waitlistReady() {
  return /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(WAITLIST.endpoint)
}

// Which link brought the visitor, so TikTok / Instagram / X bio sign-ups can be told
// apart. The bios link to coastlab.dev/vault/waitlist?utm_source=<platform>.
// Only utm_source, utm_medium and utm_campaign are kept. Each is lowercased,
// limited to letters, digits, '.', '_' and '-', and capped at 40 characters.
// The same rules run again in waitlist/Code.gs, since anyone can post to the endpoint.
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign']

export function cleanUtm(v) {
  return String(v || '')
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '')
    .replace(/^-+/, '')
    .slice(0, 40)
}

// Read once when the page loads, so the values survive anything that changes the URL later.
export function readUtm(search = typeof window === 'undefined' ? '' : window.location.search) {
  const out = {}
  try {
    const q = new URLSearchParams(search)
    for (const k of UTM_KEYS) out[k] = cleanUtm(q.get(k))
  } catch {
    for (const k of UTM_KEYS) out[k] = ''
  }
  return out
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Takes the submitted <form>'s FormData (email, age13, the utm_* hidden fields and the
// "company" honeypot). Resolves { already } on success. Throws Error with a short,
// user-facing message otherwise.
// The body is form-encoded so the browser sends a "simple" request (no CORS preflight,
// which Apps Script can't answer). Apps Script replies through a redirect to
// googleusercontent.com, which allows any origin, so the JSON reply is readable.
export async function joinWaitlist(formData) {
  if (!waitlistReady()) {
    throw new Error("The waitlist isn't open yet. Check back soon.")
  }
  const body = new URLSearchParams()
  body.set('email', String(formData.get('email') || '').trim())
  body.set('age13', formData.get('age13') === 'yes' ? 'yes' : 'no')
  body.set('company', String(formData.get('company') || ''))
  for (const k of UTM_KEYS) body.set(k, cleanUtm(formData.get(k)))
  let res
  try {
    res = await fetch(WAITLIST.endpoint, { method: 'POST', body, redirect: 'follow' })
  } catch {
    throw new Error("Couldn't reach the waitlist. Check your connection and try again.")
  }
  let data = null
  try {
    data = await res.json()
  } catch {
    /* non-JSON reply */
  }
  if (res.ok && data?.ok) return { already: Boolean(data.already) }
  if (data?.error === 'invalid_email') throw new Error('That email doesn’t look right.')
  if (data?.error === 'age') throw new Error('Vault is for ages 13 and up. Tick the box to join.')
  if (data?.error === 'busy') throw new Error('Lots of people joining right now. Try again in a few seconds.')
  throw new Error('Something went wrong on our end. Try again in a moment.')
}
