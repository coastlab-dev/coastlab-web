import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '../components/Layout'
import AppStoreBadge from '../components/AppStoreBadge'

// Vault clip fallback — coastlab.dev/clip
// Vault's iMessage clip bubbles link here as https://coastlab.dev/clip#share=…&id=…&name=…&dur=…&from=…
// iOS opens that link in a browser when the recipient doesn't have Vault. The # fragment holds the
// clip's CloudKit share link, its name and the sender's name. Browsers never send the fragment to a
// server, and this page must never read, show, log or send it either. Nothing here reads
// location.hash or location.search.
//
// Why the <Routes location> wrapper: Layout runs document.querySelector(hash) to scroll to a section.
// On '#share=…&id=…' that throws ("is not a valid selector"), which blanks the page and prints the
// whole fragment to the console. Overriding the location for everything inside means Layout, Navbar
// and Footer see '/vault/clip' with an empty hash: no querySelector on the fragment, and they show the
// Vault logo and the "by Coastlab" footer (isVaultPath). Links still navigate through the real router.
const SHELL_LOCATION = { pathname: '/vault/clip' }

const TITLE = 'Someone sent you a Vault clip'
const DESCRIPTION =
  'Vault is an iMessage app for saving the clips your group chat keeps quoting and sending them back in one tap.'

// The site defaults from index.html, restored when leaving /clip.
const DEFAULT_TITLE = 'CoastLab Development'
const DEFAULT_DESCRIPTION =
  'CoastLab Development — building tools to enhance the everyday functions of how we use technology. Makers of Vault.'

export default function Clip() {
  usePageMeta()
  return (
    <Routes location={SHELL_LOCATION}>
      <Route
        path="*"
        element={
          <Layout theme="theme-vaultapp">
            <Hero />
          </Layout>
        }
      />
    </Routes>
  )
}

// Tab title, description and noindex while on /clip, put back after. dist/clip.html and
// dist/clip/index.html get the same tags at build time (vite.config.js).
function usePageMeta() {
  useEffect(() => {
    const prevTitle = document.title
    const desc = document.querySelector('meta[name="description"]')
    const prevDesc = desc?.getAttribute('content')
    let robots = document.querySelector('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      robots.setAttribute('content', 'noindex')
      document.head.appendChild(robots)
    }
    document.title = TITLE
    desc?.setAttribute('content', DESCRIPTION)
    return () => {
      // On a direct load, clip.html already carries the clip title, description and noindex, so the
      // saved values are the clip ones. Put the site defaults back instead, and always drop noindex,
      // so the next page (reached by a client-side link) isn't left with them.
      document.title = prevTitle === TITLE ? DEFAULT_TITLE : prevTitle
      if (desc) desc.setAttribute('content', prevDesc == null || prevDesc === DESCRIPTION ? DEFAULT_DESCRIPTION : prevDesc)
      robots.remove()
    }
  }, [])
}

function Hero() {
  return (
    <section className="va-glow relative overflow-hidden">
      <div className="relative mx-auto max-w-content px-6 py-16 md:py-28">
        <div className="max-w-2xl">
          <p className="va-body mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-sm text-white/75">
            <span className="h-1.5 w-1.5 rounded-full bg-[#575AF7]" aria-hidden="true" />
            Vault clip
          </p>
          <h1 className="va-display mt-5 text-[2.4rem] leading-[1.08] md:text-[4rem] md:leading-[1.05]">
            Someone sent you a <span className="va-grad-text">Vault clip.</span>
          </h1>
          <p className="va-body mt-6 text-lg md:text-xl text-white/70 max-w-xl leading-relaxed">{DESCRIPTION}</p>

          <ol className="va-body mt-10 flex flex-col gap-4 max-w-xl">
            {['Get Vault from the App Store', 'Go back to Messages and tap the clip again.'].map((step, i) => (
              <li key={step} className="flex items-start gap-4 text-base md:text-lg text-white/85">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-sm font-semibold text-white"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>

          <div className="va-body mt-9">
            {/* Static "Coming soon on the App Store" placeholder until the App Store ID exists. */}
            <AppStoreBadge />
          </div>

          <p className="va-body mt-8 text-sm text-white/55">On a computer? Open Messages on your iPhone to play it.</p>
        </div>
      </div>
    </section>
  )
}
