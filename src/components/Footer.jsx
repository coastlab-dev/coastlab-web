import { Link, useLocation } from 'react-router-dom'
import { CONTACT_EMAIL, COMPANY } from '../config'
import { Lockup } from './Wordmark'
import { isVaultPath } from './Navbar'

export default function Footer() {
  const year = new Date().getFullYear()
  const { pathname } = useLocation()
  const isVault = isVaultPath(pathname)
  return (
    <footer className="border-t border-line mt-24">
      <div className="mx-auto max-w-content px-6 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          {isVault ? (
            // Vault pages: a small "by Coastlab" credit (lockup trim at 20px is -3px).
            <Link to="/" aria-label="by Coastlab" className="flex w-max items-center gap-2">
              <span className="text-sm text-white/55">by</span>
              <Lockup height={20} />
            </Link>
          ) : (
            <Lockup height={28} />
          )}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-2 inline-block text-sm text-white/55 hover:accent-text transition-colors"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm tracking-widest uppercase text-white/60">
          <Link to="/vault" className="hover:accent-text transition-colors">Vault</Link>
          <Link to="/support" className="hover:accent-text transition-colors">Support</Link>
          <Link to="/privacy" className="hover:accent-text transition-colors">Privacy</Link>
          <Link to="/terms" className="hover:accent-text transition-colors">Terms</Link>
        </div>
      </div>
      <div className="border-t border-line/60">
        <div className="mx-auto max-w-content px-6 py-5 text-xs text-white/40 tracking-wide">
          © {year} {COMPANY}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
