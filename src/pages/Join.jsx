import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Layout from '../components/Layout'
import useReveal from '../hooks/useReveal'
import AppStoreBadge from '../components/AppStoreBadge'

// Shared vault invites: coastlab.dev/join#t=<token>&z=<zone>
// With Vault installed, iOS opens the app instead of this page
// (public/.well-known/apple-app-site-association). This is what everyone else sees.
// The fragment is a secret: check only that both parts are there. Never show, store,
// log or send them. Browsers don't send the fragment to the server.
function hasInvite(hash) {
  const params = new URLSearchParams(hash.slice(1))
  return Boolean(params.get('t')?.trim() && params.get('z')?.trim())
}

export default function Join() {
  useReveal()
  useEffect(() => {
    const prev = document.title
    document.title = 'You’re invited to a shared vault'
    // join.html ships with noindex (vite.config.js). Take it out on leaving, so it doesn't
    // stick to the next page, and put it back if the visitor returns.
    const robots = document.querySelector('meta[name="robots"]') ?? document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    return () => {
      document.title = prev
      robots.remove()
    }
  }, [])

  const { hash } = useLocation()
  const onIPhone = /iPhone|iPod/.test(navigator.userAgent)

  return (
    <Layout theme="theme-vaultapp">
      <section className="va-glow relative overflow-hidden">
        <div className="relative mx-auto max-w-2xl px-6 py-16 md:py-28">
          <p className="reveal va-body inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-sm text-white/75">
            <span className="h-1.5 w-1.5 rounded-full bg-[#575AF7]" aria-hidden="true" />
            Shared vault invite
          </p>
          <h1 className="reveal va-display mt-5 text-[2.4rem] leading-[1.08] md:text-6xl md:leading-[1.05]">
            You&rsquo;re invited to a <span className="va-grad-text">shared vault.</span>
          </h1>
          <p className="reveal va-body mt-6 text-lg md:text-xl text-white/70 leading-relaxed">
            Vault is an iMessage app for saving the clips your group chat keeps quoting and sending
            them back in one tap.
          </p>
          <div className="reveal va-card va-body mt-9 p-6 text-lg text-white/85 leading-relaxed">
            <NextStep complete={hasInvite(hash)} onIPhone={onIPhone} />
          </div>
        </div>
      </section>
    </Layout>
  )
}

function NextStep({ complete, onIPhone }) {
  if (!complete) return <p>This invite link looks incomplete. Ask for a new one.</p>
  return (
    <>
      {onIPhone ? (
        <ol className="list-decimal space-y-2 pl-6 marker:text-white/50">
          <li className="pl-1">Get Vault from the App Store</li>
          <li className="pl-1">Come back here and tap the invite link again.</li>
        </ol>
      ) : (
        <p>Open this link on your iPhone to join.</p>
      )}
      <div className="mt-6">
        {/* Static "Coming soon" placeholder, as on /vault. AT LAUNCH: link it to Vault's
            App Store page, with the label "Download Vault on the App Store". */}
        <AppStoreBadge />
      </div>
    </>
  )
}
