import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import useReveal from '../hooks/useReveal'
import { CONTACT_EMAIL } from '../config'

export default function Home() {
  useReveal()
  return (
    <Layout theme="theme-main">
      {/* Hero */}
      <section className="ambient relative overflow-hidden">
        <div className="mx-auto max-w-content px-6 pt-24 pb-28 md:pt-32 md:pb-36">
          <p className="reveal text-sm tracking-[0.3em] uppercase text-white/50 mb-6">
            Software, thoughtfully made
          </p>
          <h1 className="reveal text-5xl md:text-7xl leading-[1.05] font-light max-w-4xl">
            Tools that make the way we use{' '}
            <span className="accent-text">technology</span> feel effortless.
          </h1>
          <p className="reveal mt-8 max-w-2xl text-lg md:text-xl text-white/65 leading-relaxed">
            CoastLab Development builds products we're passionate about — starting
            with the small, everyday moments technology should get right.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-brand-blue text-ink text-sm tracking-widest uppercase hover:brightness-110 transition"
            >
              Projects
            </a>
            <a
              href="#about"
              className="px-7 py-3 rounded-full border border-line text-white/80 text-sm tracking-widest uppercase hover:accent-border hover:accent-text transition"
            >
              About Us
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow="About Us" title="Built from passion, for people.">
        <p className="reveal text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl">
          CoastLab Development started with a passion for creating tools to
          enhance the everyday functions of how we use technology. Here at CoastLab
          we start with projects we are passionate about internally and want to
          share with the world. We believe this intrinsic desire to create our
          products is imperative to driving innovation and staying empathetic to
          users.
        </p>
      </Section>

      {/* Current Projects: the one section in Vault's look (va-* classes) */}
      <section id="projects" className="scroll-mt-20 border-t border-line/50 bg-ink relative overflow-hidden">
        <div className="mx-auto max-w-content px-6 py-20 md:py-28">
          <p className="reveal va-eyebrow mb-4">Current Projects</p>
          <h2 className="reveal va-display text-3xl md:text-5xl mb-10">What we're building.</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="reveal relative">
              {/* One soft glow behind the Vault card, in .va-glow's pink and indigo.
                  closest-side fades it out inside its box (no hard edges); the section clips it. */}
              <div
                className="pointer-events-none absolute -inset-x-12 -inset-y-20"
                style={{
                  background:
                    'radial-gradient(closest-side at 72% 40%, rgba(255, 45, 120, 0.22), transparent), radial-gradient(closest-side at 30% 35%, rgba(88, 86, 214, 0.28), transparent)',
                }}
                aria-hidden="true"
              />
              <Link
                to="/vault"
                className="va-card relative z-10 flex h-full flex-col overflow-hidden p-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-64 w-64"
                  style={{
                    background:
                      'radial-gradient(closest-side, rgba(255, 45, 120, 0.30), rgba(88, 86, 214, 0.18) 55%, transparent)',
                  }}
                  aria-hidden="true"
                />
                <div className="relative flex flex-1 flex-col items-start">
                  <span className="va-body inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-sm text-white/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#575AF7]" aria-hidden="true" />
                    iMessage app
                  </span>
                  <h3 className="va-display mt-5 text-[2rem] leading-tight">Vault</h3>
                  <p className="va-body mt-2 text-white/70">
                    the sound your group chat quotes, one tap away.
                  </p>
                  <p className="va-body mt-4 text-white/65 leading-relaxed">
                    Save the clips your friends keep quoting and send them back in one tap,
                    right inside iMessage. Start a shared vault for the whole crew.
                  </p>
                  <span className="va-btn va-body mt-8 inline-flex w-full min-[480px]:w-auto items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold text-white">
                    Explore Vault
                  </span>
                </div>
              </Link>
            </div>

            <div className="reveal rounded-[24px] border border-dashed border-white/15 bg-ink p-8 flex flex-col justify-center">
              <div className="va-body text-xs tracking-[0.25em] uppercase text-white/45">
                Coming later
              </div>
              <h3 className="va-display mt-4 text-2xl text-white/60">More on the way</h3>
              <p className="va-body mt-3 text-white/45 leading-relaxed">
                We're just getting started. Future products will live here as we
                keep building tools worth sharing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <Section id="contact" eyebrow="Contact Us" title="Say hello.">
        <p className="reveal text-lg text-white/70 max-w-2xl leading-relaxed">
          Questions, ideas, or just want to talk shop? We'd love to hear from you.
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="reveal mt-8 inline-block text-2xl md:text-4xl font-light accent-text hover:brightness-110 transition break-all"
        >
          {CONTACT_EMAIL}
        </a>
      </Section>
    </Layout>
  )
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line/50">
      <div className="mx-auto max-w-content px-6 py-20 md:py-28">
        <p className="reveal text-sm tracking-[0.3em] uppercase text-white/45 mb-4">
          {eyebrow}
        </p>
        <h2 className="reveal text-3xl md:text-5xl font-light mb-10">{title}</h2>
        {children}
      </div>
    </section>
  )
}
