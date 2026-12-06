import { Link } from 'react-router-dom'

// Coastlab lockup (mark + wordmark). The site is dark on every page, so the
// dark-background variant is used. `height` sets its size (header 32, footer 28,
// the line heights of the text wordmark it replaces).
const LOCKUP_SRC = '/brand/coastlab/coastlab-lockup-dark.svg'
// viewBox is 216.2 x 48
const RATIO = 216.2 / 48

export function Lockup({ height = 32, className = '' }) {
  return (
    <img
      src={LOCKUP_SRC}
      alt="Coastlab"
      width={Math.round(height * RATIO)}
      height={height}
      className={`block w-auto max-w-none ${className}`}
      // The mark starts 7.5 units into the 48-unit viewBox; pull it back so its
      // left edge lines up with the content edge.
      style={{ height, marginLeft: -(7.5 / 48) * height }}
    />
  )
}

export default function Wordmark({ to = '/', className = '' }) {
  return (
    <Link to={to} className={`inline-flex items-center ${className}`}>
      <Lockup height={32} />
    </Link>
  )
}
