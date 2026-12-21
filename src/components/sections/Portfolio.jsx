import { useState } from 'react'
import { BatteryCharging, Cctv, CodeXml, Network } from 'lucide-react'
import Photo from '../ui/Photo.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { PORTFOLIO, PORTFOLIO_FILTERS } from '../../data/portfolio.js'
import { trackEvent } from '../../lib/analytics.js'

const SOLUTION_ICONS = { web: CodeXml, mikrotik: Network, cctv: Cctv, power: BatteryCharging }

export default function Portfolio() {
  const [filter, setFilter] = useState('all')
  const items = filter === 'all' ? PORTFOLIO : PORTFOLIO.filter((item) => item.category.includes(filter))

  const choose = (id) => {
    setFilter(id)
    trackEvent('portfolio_filter', { filter: id })
  }

  return (
    <section id="portofolio" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading title="Solusi untuk kebutuhan Anda">Masalah yang umum di tiap jenis usaha, dan cara kami menanganinya.</SectionHeading>
        <div role="group" aria-label="Filter solusi" className="mt-8 flex flex-wrap gap-2">
          {PORTFOLIO_FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => choose(id)}
              className={`min-h-11 rounded-lg border px-4 text-sm font-semibold transition-colors ${
                filter === id ? 'border-accent bg-accent/15 text-accent-strong' : 'border-line-strong text-body hover:border-accent/50 hover:text-heading'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.id} className="card flex flex-col overflow-hidden">
              {item.photo && <Photo name={item.photo} className="aspect-video w-full" />}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
                <dl className="mb-5 mt-4 space-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold text-muted">Masalah</dt>
                    <dd>{item.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-muted">Solusi kami</dt>
                    <dd>
                      <ul className="mt-2 space-y-2">
                        {item.solutions.map(([type, text]) => {
                          const Icon = SOLUTION_ICONS[type]
                          return (
                            <li key={text} className="flex gap-2.5">
                              <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                              {text}
                            </li>
                          )
                        })}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-accent">{item.impact ? 'Hasil' : 'Yang Anda dapatkan'}</dt>
                    <dd className="text-base font-semibold leading-snug text-heading">{item.impact ?? item.benefit}</dd>
                  </div>
                </dl>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
