import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const SETTLE_MS = 10000

// Jump to el, then keep it in place while web fonts swap in and resize the page.
// Stops for good as soon as the visitor scrolls. Returns a cleanup function.
function landOn(el) {
  const root = document.documentElement
  const layout = () => `${el.offsetTop},${root.scrollHeight}`
  let y, lastLayout, start, frame

  const jump = () => {
    el.scrollIntoView({ behavior: 'instant', block: 'start' })
    y = window.scrollY
    lastLayout = layout()
  }
  const stop = () => {
    cancelAnimationFrame(frame)
    root.style.overflowAnchor = ''
  }
  // WebKit can run this before the site's stylesheet loads, when the page is too
  // short to scroll. It then does its own hash scroll, so wait and jump after that.
  const begin = () => {
    const styled = getComputedStyle(document.querySelector('header')).position === 'fixed'
    if (styled) jump()
    frame = requestAnimationFrame(styled ? check : begin)
  }
  const check = (now) => {
    start ??= now // first visible frame, so a background tab still gets its time
    const changed = layout() !== lastLayout
    // A shorter page pulls the scroll position up without the visitor doing it.
    const clamped =
      changed && window.scrollY < y && window.scrollY >= root.scrollHeight - root.clientHeight - 1
    if (Math.abs(window.scrollY - y) > 1 && !clamped) return stop()
    if (changed) jump()
    if (now - start > SETTLE_MS) return stop()
    frame = requestAnimationFrame(check)
  }

  // The browser's own scroll anchoring would look like the visitor scrolling.
  root.style.overflowAnchor = 'none'
  begin()
  return stop
}

// Smooth scrolling starts with the first link click, never during load (see index.css).
function enableSmoothScroll(e) {
  if (e.target.closest('a')) document.documentElement.classList.add('smooth-scroll')
}

// theme: 'theme-main' (blue) or 'theme-vault' (red). Kept per-page so themes never bleed.
export default function Layout({ theme = 'theme-main', children }) {
  const { pathname, hash } = useLocation()
  const mounted = useRef(false)

  // Scroll to top on route change, or to the hash target when present.
  useEffect(() => {
    const arriving = !mounted.current
    mounted.current = true
    if (hash) {
      // Not querySelector: it throws on a fragment like /join's #t=…&z=…, which blanks the page.
      const el = document.getElementById(hash.slice(1))
      if (el) {
        if (arriving) return landOn(el)
        el.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return (
    <div className={`${theme} min-h-screen flex flex-col`} onClickCapture={enableSmoothScroll}>
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </div>
  )
}
