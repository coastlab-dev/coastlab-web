// Phone frame around a real Vault screenshot. Used for every phone on /vault and
// /vault/waitlist so they all match. Screens are 660px-wide .webp exports in
// public/brand/vault/screens/ (2x for the 330px max frame).
// 260px wide on mobile, 300px from md up by default; pass `width` (Tailwind width
// classes) to change that, e.g. the smaller phones in the /vault How it works cards.
// The screenshot keeps its own aspect ratio, so it is never cropped; max-w-full
// lets it shrink inside a narrow card.
export default function VaultPhone({ src, alt, eager = false, width = 'w-[260px] md:w-[300px]', className = '' }) {
  return (
    <div className={`va-phone ${width} max-w-full rounded-[44px] p-[9px] ${className}`}>
      <img
        src={src}
        alt={alt}
        width="660"
        height="1434"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="block w-full h-auto rounded-[36px] bg-black"
      />
    </div>
  )
}
