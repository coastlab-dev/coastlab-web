import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Layout from '../components/Layout'
import useReveal from '../hooks/useReveal'
import AppStoreBadge from '../components/AppStoreBadge'
import VaultPhone from '../components/VaultPhone'

// Vault product page — coastlab.dev/vault
// Same app look as /vault/waitlist (theme-vaultapp: Comfortaa + Outfit, indigo accent,
// pink→indigo logo gradient, gold ✦ for Vault Plus only). Phones are real v0.8 screens
// with made-up people and 555 numbers, in public/brand/vault/screens/.

const TITLE = 'Vault: save and send the sounds your group chat quotes'
const DESCRIPTION =
  'Save the clips your friends can’t stop quoting and send them back in one tap, without leaving iMessage. No account, just your iCloud.'

const SCREENS = '/brand/vault/screens'

const steps = [
  {
    k: 'save',
    src: `${SCREENS}/step-save-trim.webp`,
    alt: 'Trimming audio from a video in Vault, named "the incident"',
    title: 'pull the funny part out of a video',
    body: 'Record it, or grab the audio from a video. Trim it, name it, keep it.',
  },
  {
    k: 'send',
    src: `${SCREENS}/step-send.webp`,
    alt: 'A Vault clip delivered in iMessage with "tap to play"',
    title: 'send it in one tap',
    body: 'Open Vault in iMessage, tap a clip, and it lands in the chat.',
  },
  {
    k: 'play',
    src: `${SCREENS}/step-play.webp`,
    alt: 'The Vault player playing "NO WAY" from Jay, with Save Clip',
    title: 'they tap it. it\u00a0plays. they save it.', // nbsp keeps "it plays" together
    body: 'It plays right in Messages, and friends with Vault can save it to their own.',
  },
]

const features = [
  ['native to iMessage', 'Make and send clips right in the conversation.'],
  ['no account', 'Vault uses your iCloud. There’s nothing to sign up for.'],
  ['private by design', 'Your clips live in your own iCloud, not on our servers.'],
  ['audio from video', 'Pull and trim the audio from videos you already have.'],
  ['save friends’ clips', 'Got a Vault clip? Save it to your own Vault in one tap.'],
  ['made for the group chat', 'Shared vaults, invites, and a ‘new’ badge when someone adds a clip.'],
]

// Primary button. Full width below 480px, its natural width above.
const primaryBtn =
  'va-btn inline-flex w-full min-[480px]:w-auto items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold text-white'

export default function Vault() {
  useReveal()
  usePageMeta(TITLE, DESCRIPTION)
  // Carry ?utm_source etc. from the ad through to the waitlist form.
  const { search } = useLocation()
  const waitlistTo = `/vault/waitlist${search}`

  return (
    <Layout theme="theme-vaultapp">
      <Hero waitlistTo={waitlistTo} />
      <Positioning />
      <HowItWorks />
      <SharedVaults />
      <Features />
      <Plus />
      <Closing waitlistTo={waitlistTo} />
    </Layout>
  )
}

// Sets the tab title and meta description while on /vault, and puts them back after.
// The static dist/vault.html gets the same values at build time (vite.config.js).
function usePageMeta(title, description) {
  useEffect(() => {
    const prevTitle = document.title
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content')
    document.title = title
    meta?.setAttribute('content', description)
    return () => {
      document.title = prevTitle
      if (meta && prevDesc != null) meta.setAttribute('content', prevDesc)
    }
  }, [title, description])
}

/* ---------------------------------------------------------------- 1. hero */

function Hero({ waitlistTo }) {
  return (
    <section className="va-glow relative overflow-hidden">
      <div className="relative mx-auto max-w-content px-6 py-16 md:py-28 grid md:grid-cols-[1.05fr_.95fr] gap-14 items-center">
        <div>
          <div className="reveal flex items-center gap-3">
            <img src="/brand/vault/vault-mark.png" alt="" className="h-9 w-auto" />
            <img src="/brand/vault/vault-wordmark-white.png" alt="Vault" className="h-7 w-auto" />
          </div>
          <p className="reveal va-body mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-sm text-white/75">
            <span className="h-1.5 w-1.5 rounded-full bg-[#575AF7]" aria-hidden="true" />
            iMessage app &middot; coming soon to iPhone
          </p>
          <h1 className="reveal va-display mt-5 text-[2.4rem] leading-[1.08] md:text-[4rem] md:leading-[1.05]">
            the sound your group chat quotes, <span className="va-grad-text">one tap away.</span>
          </h1>
          <p className="reveal va-body mt-6 text-lg md:text-xl text-white/70 max-w-xl leading-relaxed">
            Save the clips your friends can&rsquo;t stop quoting and send them back in one tap,
            without leaving iMessage. No account, just your iCloud.
          </p>
          <div className="reveal va-body mt-9 flex flex-wrap items-center gap-4">
            <Link to={waitlistTo} className={primaryBtn}>
              Join the waitlist
            </Link>
            {/* Static "Coming soon on the App Store" placeholder, not a link. */}
            <AppStoreBadge />
          </div>
        </div>
        <div className="reveal flex justify-center md:justify-end">
          <VaultPhone
            eager
            src={`${SCREENS}/hero-imessage-drawer.webp`}
            alt='Vault open in iMessage, showing saved clips under a sent "tap to play" clip'
          />
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 2. positioning */

function Positioning() {
  return (
    <section className="border-t border-white/10">
      <div className="mx-auto max-w-content px-6 py-16 md:py-28">
        <p className="reveal va-eyebrow">why vault</p>
        <h2 className="reveal va-display mt-3 text-[1.75rem] md:text-[2rem] leading-tight">
          something you already needed.
        </h2>
        <p className="reveal va-body mt-5 max-w-2xl text-lg text-white/70 leading-relaxed">
          Your group chat already has its sounds: the laugh, the voice crack, the 3am rant. Right
          now they&rsquo;re buried in screen recordings and camera roll. Vault keeps them in one
          place, ready to send.
        </p>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 3. how it works */

function HowItWorks() {
  return (
    <section className="border-t border-white/10">
      <div className="mx-auto max-w-content px-6 py-16 md:py-28">
        <p className="reveal va-eyebrow">how it works</p>
        <h2 className="reveal va-display mt-3 text-[1.9rem] leading-tight md:text-[3rem]">
          save it. send it. they play it.
        </h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {steps.map((s) => (
            <div key={s.k} className="reveal va-card w-full max-w-md mx-auto lg:max-w-none p-4 flex flex-col gap-5">
              <div className="va-art rounded-2xl px-3 py-6 flex justify-center">
                {/* 220px below lg so the stacked cards stay short; unchanged from lg up. */}
                <VaultPhone src={s.src} alt={s.alt} width="w-[220px] lg:w-[300px]" />
              </div>
              <div className="px-2 pb-2">
                <h3 className="va-display text-xl text-balance">{s.title}</h3>
                <p className="va-body mt-2 text-base text-white/70 leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 4. shared vaults */

function SharedVaults() {
  return (
    <section className="border-t border-white/10">
      <div className="mx-auto max-w-content px-6 py-16 md:py-28 grid md:grid-cols-[.95fr_1.05fr] gap-14 items-center">
        {/* Text first on mobile; phone on the left from md up, mirroring the hero. */}
        <div className="reveal order-2 md:order-1 flex justify-center md:justify-start">
          <VaultPhone
            src={`${SCREENS}/shared-friday-night.webp`}
            alt="The Friday Night shared vault with five clips and four members"
          />
        </div>
        <div className="order-1 md:order-2">
          <p className="reveal va-eyebrow flex items-center gap-2">
            shared vaults <span className="va-new tracking-normal normal-case">new</span>
          </p>
          <h2 className="reveal va-display mt-3 text-[1.9rem] leading-tight md:text-[3rem]">
            one vault for the whole group chat.
          </h2>
          <p className="reveal va-body mt-5 max-w-xl text-lg text-white/70 leading-relaxed">
            Start a vault, drop an invite in the chat, and everyone adds the clips they keep
            quoting. Up to 10 people per vault.
          </p>
          <p className="reveal va-body mt-4 text-base text-white/70">
            Joining needs an invite from the vault&rsquo;s owner.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 5. features */

function Features() {
  return (
    <section className="border-t border-white/10" aria-labelledby="vault-features">
      <div className="mx-auto max-w-content px-6 py-16 md:py-28">
        <h2 id="vault-features" className="sr-only">Features</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, body]) => (
            <div key={title} className="reveal va-card p-6">
              <h3 className="va-display text-xl text-balance">{title}</h3>
              <p className="va-body mt-2 text-base text-white/70 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 6. vault plus */

function Plus() {
  return (
    <section className="border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-content px-6 py-16 md:py-28">
        <div className="reveal relative">
          {/* The one soft glow behind the Plus card (gold, since gold is Plus). */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 rounded-[48px]"
            style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(240, 182, 73, 0.14), transparent 70%)' }}
          />
          <div className="va-plus-card relative rounded-[28px] p-7 md:p-12 grid md:grid-cols-[1.1fr_.9fr] gap-10 items-center">
            <div>
              <h2 className="va-display text-[1.9rem] leading-tight md:text-[3rem]">
                <span className="text-[#F0B649]" aria-hidden="true">✦</span> Vault Plus
              </h2>
              <p className="va-display mt-4 text-xl md:text-2xl text-white/90">
                20-second clips and room for 50.
              </p>
              <p className="va-body mt-4 max-w-lg text-lg text-white/75 leading-relaxed">
                Free Vault saves 20 clips up to 10 seconds each. Plus doubles the length and raises
                the limit to 50. One-time $9.99, not a subscription.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <VaultPhone
                src={`${SCREENS}/plus-vault-row.webp`}
                alt="A shared vault with a Vault Plus clip marked by a gold sparkle"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 7. closing */

function Closing({ waitlistTo }) {
  return (
    <section className="border-t border-white/10">
      <div className="mx-auto max-w-content px-6 py-16 md:py-28 text-center">
        <h2 className="reveal va-display text-[1.9rem] leading-tight md:text-[3rem]">
          vaults are better with the crew.
        </h2>
        <p className="reveal va-body mt-4 text-lg text-white/70 max-w-xl mx-auto">
          Get on the list and we&rsquo;ll email you the day Vault is on the App Store.
        </p>
        <div className="reveal va-body mt-8 flex flex-wrap justify-center gap-4">
          <Link to={waitlistTo} className={primaryBtn}>
            Join the waitlist
          </Link>
          <Link
            to="/support"
            className="va-ghost inline-flex w-full min-[480px]:w-auto items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold"
          >
            Vault support
          </Link>
        </div>
      </div>
    </section>
  )
}
