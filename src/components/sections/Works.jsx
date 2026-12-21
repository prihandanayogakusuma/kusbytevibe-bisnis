import { useState } from 'react'
import { ArrowRight, Cctv, Check, Network, Pause, Play, Router, Server } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { DEMO, INFRA_WORK, WORKS } from '../../data/works.js'
import { trackEvent } from '../../lib/analytics.js'

const SCOPE_ICONS = { router: Router, network: Network, server: Server, cctv: Cctv }

export default function Works() {
  return (
    <section id="karya" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading title="Hasil karya kami">Website, aplikasi, dan infrastruktur jaringan yang sudah kami kerjakan.</SectionHeading>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WORKS.map(({ id, label, title, description, image, link }) => (
            <article key={id} className="card flex flex-col overflow-hidden">
              <WorkImage {...image} className="border-b border-line" />
              <div className="flex flex-1 flex-col items-start p-5 sm:p-6">
                <span className="tag">{label}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{description}</p>
                {link && (
                  <a
                    href={link.href}
                    onClick={() => trackEvent('work_open', { work: id })}
                    className="mt-auto flex min-h-11 items-center gap-2 pt-3 text-sm font-semibold text-accent hover:text-accent-strong"
                  >
                    {link.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <article className={`card mt-5 grid gap-8 p-5 sm:p-8 ${INFRA_WORK.companies.length ? 'lg:grid-cols-2 lg:gap-14' : ''}`}>
          <div>
            <h3 className="text-2xl font-bold leading-snug">{INFRA_WORK.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{INFRA_WORK.description}</p>
            <ul className={`mt-5 grid gap-3 sm:grid-cols-2 ${INFRA_WORK.companies.length ? '' : 'lg:grid-cols-4'}`}>
              {INFRA_WORK.scope.map(({ icon, label }) => {
                const Icon = SCOPE_ICONS[icon]
                return (
                  <li key={label} className="flex items-center gap-2.5">
                    <Icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
                    {label}
                  </li>
                )
              })}
            </ul>
          </div>
          {INFRA_WORK.companies.length > 0 && <LogoCarousel companies={INFRA_WORK.companies} />}
        </article>

        <article className="card mt-5 grid overflow-hidden lg:grid-cols-[1.3fr_1fr]">
          <WorkImage {...DEMO.image} className="border-b border-line lg:h-full lg:border-b-0 lg:border-r" />
          <div className="flex flex-col items-start justify-center p-5 sm:p-8">
            <span className="tag">{DEMO.label}</span>
            <h3 className="mt-3 text-2xl font-bold leading-snug">{DEMO.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{DEMO.description}</p>
            <ul className="mb-6 mt-4 space-y-2">
              {DEMO.points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <a href={DEMO.link.href} onClick={() => trackEvent('work_open', { work: DEMO.id })} className="btn-primary w-full sm:w-auto">
              {DEMO.link.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

// Daftar diulang tiga kali supaya putarannya tersambung tanpa celah, juga di layar lebar.
const COPIES = [0, 1, 2]

function LogoCarousel({ companies }) {
  const [paused, setPaused] = useState(false)
  const Icon = paused ? Play : Pause
  return (
    <div className="min-w-0 self-center">
      <div className="marquee" data-paused={paused || undefined}>
        <div className="marquee-track">
          {COPIES.map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined} className="marquee-group">
              {companies.map(({ name, logo }) => (
                <li key={name} className="mr-3 w-48 shrink-0">
                  {/* Latar selalu putih supaya warna logo tetap terbaca di mode gelap. */}
                  <img
                    src={logo.src}
                    alt={name}
                    width={logo.width}
                    height={logo.height}
                    decoding="async"
                    className="h-32 w-full rounded-xl border border-line bg-white object-contain p-4"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Jalankan logo' : 'Jeda logo'}
        className="mx-auto mt-2 grid size-11 place-items-center rounded-lg text-muted hover:text-accent motion-reduce:hidden"
      >
        <Icon className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}

function WorkImage({ src, alt, className }) {
  return (
    <img src={src} alt={alt} width="800" height="450" loading="lazy" decoding="async" className={`aspect-video w-full object-cover object-top ${className}`} />
  )
}
