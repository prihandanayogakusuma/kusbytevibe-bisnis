import { useId } from 'react'
import { COMPANY_INFO } from '../../data/catalog.js'

export const LOGO_VIEWBOX = '345 267 335 334'
export const LOGO_PATHS = [
  'M357 267H435A72.5 72.5 0 0 1 435 412H357Q345 412 345 400V279Q345 267 357 267ZM366 289V390H435A50.5 50.5 0 0 0 435 289Z',
  'M680 267H582Q577 267 573 271L414 434H444L586 289H630L491 432L630 579H586L490 477Q468 456 440 456H357Q345 456 345 468V589Q345 601 357 601H440A71 71 0 0 0 511 531L573 597Q577 601 582 601H680L521 432L536 417L616 502L680 364H655L610 463L551 401ZM366 478H443L398 524V556L466 487A50 50 0 0 1 440 579H366Z',
]

/** Simbol logo. Birunya mengikuti tema: asli di mode terang, dicerahkan di mode gelap. */
export function LogoMark({ className }) {
  const id = useId()
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} aria-hidden="true">
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="345" x2="680" y1="0" y2="0">
        <stop stopColor="rgb(var(--brand))" />
        <stop offset="1" stopColor="#00c2ff" />
      </linearGradient>
      <g fill={`url(#${id})`} fillRule="evenodd">
        {LOGO_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  )
}

export default function Logo() {
  const [first, second, third] = COMPANY_INFO.wordmark
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="size-10 shrink-0" />
      <span className="leading-tight">
        <span className="block font-display text-xl font-bold tracking-tight text-heading">
          {first}
          <span className="text-brand">{second}</span>
          <span className="text-vibe">{third}</span>
        </span>
        <span className="block text-xs text-body">{COMPANY_INFO.tagline}</span>
      </span>
    </span>
  )
}
