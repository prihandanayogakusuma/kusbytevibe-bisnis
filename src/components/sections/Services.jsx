import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Photo from '../ui/Photo.jsx'
import ServiceIcon from '../ui/ServiceIcon.jsx'
import Tabs, { tabPanelProps } from '../ui/Tabs.jsx'
import { SERVICES } from '../../data/catalog.js'
import { LANDING_PAGES } from '../../data/landing.js'

const TABS = [
  { id: 'web', label: 'Web & App Development' },
  { id: 'infra', label: 'Infrastruktur MikroTik, Cisco & CCTV' },
]

export default function Services({ onEstimate, onRequest }) {
  const [tab, setTab] = useState('web')

  return (
    <section id="layanan" className="section border-t border-line">
      <div className="container-page">
        <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
        <SectionHeading title="Software dan jaringan, ditangani satu tim">
          Tidak ada lagi vendor web dan vendor jaringan yang saling lempar tanggung jawab.
        </SectionHeading>
        <div className="mt-8">
          <Tabs id="layanan" label="Kategori layanan" items={TABS} value={tab} onChange={setTab} />
        </div>
        </div>
        <Photo name={tab} className="aspect-video w-full rounded-2xl" />
        </div>
        <div {...tabPanelProps('layanan', tab)} className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {SERVICES[tab].map((service) => (
              <article key={service.id} className="card flex flex-col p-5 sm:p-6 md:[&:last-child:nth-child(odd)]:col-span-2">
                <ServiceIcon name={service.icon} className="size-8 text-accent" />
                <h3 className="mt-4 text-xl font-bold leading-snug">{service.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
                <a
                  href="#kontak"
                  onClick={() => onRequest(service.id)}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-4 text-sm font-semibold text-accent hover:text-accent-strong"
                >
                  Konsultasikan layanan ini
                  <span className="sr-only">: {service.title}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <a href="#kalkulator" onClick={() => onEstimate(tab)} className="btn-secondary mt-6 w-full sm:w-auto">
            {tab === 'web' ? 'Hitung estimasi web & aplikasi' : 'Hitung estimasi jaringan & CCTV'}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <p className="mt-5 leading-relaxed text-muted">
            Selengkapnya:{' '}
            {LANDING_PAGES.filter((page) => page.category === tab).map((page, index) => (
              <span key={page.slug}>
                {index > 0 && ' · '}
                <a href={`/${page.slug}`} className="font-semibold text-accent underline underline-offset-2 hover:text-accent-strong">
                  {page.name}
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
