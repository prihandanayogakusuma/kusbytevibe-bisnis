import { useId } from 'react'
import { LOGO_PATHS, LOGO_VIEWBOX } from './Logo.jsx'
import { COMPANY_INFO } from '../../data/catalog.js'

// Kabel dari logo ke tepi panggung, dalam ruang 400 x 400.
const CABLES = [
  'M128 140H70V78H-10',
  'M128 178H44V214H-10',
  'M176 98V52H118V-10',
  'M224 98V36H296V-10',
  'M272 140H326V92H410',
  'M272 178H352V226H410',
  'M150 262V304H72V410',
  'M250 262V312H334V410',
]
const NODES = [[70, 78], [44, 214], [118, 52], [296, 36], [326, 92], [352, 226], [72, 304], [334, 312]]

/** Logo di balik foto. Gerakannya hanya berjalan saat `active`; gayanya ada di index.css (.logo-stage). */
export default function LogoStage({ active }) {
  const id = useId()
  return (
    <div aria-hidden="true" data-active={active || undefined} className="logo-stage absolute inset-0 bg-gradient-to-br from-canvas to-band">
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none">
        {CABLES.map((d, index) => (
          <g key={d} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={d} stroke="rgb(var(--line-strong))" opacity="0.55" />
            <path d={d} pathLength="100" stroke="rgb(var(--vibe))" strokeWidth="3" className="logo-pulse" style={{ animationDelay: `${0.5 + index * 0.28}s` }} />
          </g>
        ))}
        {NODES.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="rgb(var(--canvas))" stroke="rgb(var(--vibe))" strokeWidth="1.5" />
        ))}
      </svg>

      <div className="logo-tilt absolute inset-0 grid place-content-center justify-items-center gap-5 pb-12">
        <div className="relative">
          <span className="logo-ripple absolute inset-0 rounded-full border-2 border-vibe" />
          <svg viewBox={LOGO_VIEWBOX} className="logo-float relative size-28 overflow-visible sm:size-40">
            <linearGradient id={`${id}-fill`} gradientUnits="userSpaceOnUse" x1="345" x2="680" y1="0" y2="0">
              <stop stopColor="rgb(var(--brand))" />
              <stop offset="1" stopColor="#00c2ff" />
            </linearGradient>
            <linearGradient id={`${id}-shine`}>
              <stop stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id={`${id}-clip`}>
              {LOGO_PATHS.map((d) => (
                <path key={d} d={d} clipRule="evenodd" />
              ))}
            </clipPath>
            {LOGO_PATHS.map((d, index) => (
              <path key={d} d={d} fill={`url(#${id}-fill)`} fillRule="evenodd" className={index ? 'logo-half-right' : 'logo-half-left'} />
            ))}
            <g clipPath={`url(#${id}-clip)`}>
              <rect x="200" y="240" width="130" height="390" fill={`url(#${id}-shine)`} className="logo-shine" />
            </g>
          </svg>
        </div>
        <p className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {COMPANY_INFO.wordmark.map((part, index) => (
            <span key={part} className={`logo-word inline-block ${['text-heading', 'text-brand', 'text-vibe'][index]}`} style={{ animationDelay: `${0.35 + index * 0.12}s` }}>
              {part}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
