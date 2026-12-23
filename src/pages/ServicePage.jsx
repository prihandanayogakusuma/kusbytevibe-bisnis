import { useState } from 'react'
import { ArrowRight, Calculator, Check, ChevronDown, MessageCircle, MonitorPlay } from 'lucide-react'
import { WhatsAppProvider, useWhatsApp } from '../components/WhatsAppProvider.jsx'
import PromoBar from '../components/layout/PromoBar.jsx'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import FloatingWhatsApp from '../components/layout/FloatingWhatsApp.jsx'
import TrustStrip from '../components/sections/TrustStrip.jsx'
import Process from '../components/sections/Process.jsx'
import { PackageCard } from '../components/sections/Packages.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import ServiceIcon from '../components/ui/ServiceIcon.jsx'
import Photo from '../components/ui/Photo.jsx'
import { COMPANY_INFO, PACKAGES, SERVICES } from '../data/catalog.js'
import { FAQ } from '../data/faq.js'
import { LANDING_PAGES } from '../data/landing.js'
import { DEMO, INFRA_WORK, WORKS } from '../data/works.js'
import { buildServiceMessage } from '../lib/whatsapp.js'

const pick = (items, ids) => ids.map((id) => items.find((item) => item.id === id)).filter(Boolean)

/** FAQ khusus halaman ini, disusul FAQ umum yang relevan. Dipakai juga untuk JSON-LD. */
export const getPageFaq = (page) => [...page.faq, ...pick(FAQ, page.sharedFaq ?? [])]

export default function ServicePage({ page }) {
  return (
    <WhatsAppProvider>
      <PromoBar />
      <Header home={false} />
      <main>
        <PageHero page={page} />
        <TrustStrip subject={page.topic} />
        <Benefits page={page} />
        <ServiceList page={page} />
        <PackageList page={page} />
        <PageWorks page={page} />
        <Process />
        <PageFaq page={page} />
        <ClosingCta page={page} />
        <OtherPages page={page} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </WhatsAppProvider>
  )
}

function PageHero({ page }) {
  const send = useWhatsApp()
  return (
    <section className="bg-gradient-to-b from-hero to-canvas">
      <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <a href="/" className="hover:text-accent">
              Beranda
            </a>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{page.name}</span>
          </nav>
          <p className="mt-6 inline-block rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent-strong sm:text-sm">
            {page.eyebrow}
          </p>
          <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.15] tracking-tight sm:text-5xl sm:leading-[1.1]">{page.h1}</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">{page.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" onClick={() => send(buildServiceMessage(page.name), `landing_${page.slug}`)} className="btn-primary">
              <MessageCircle className="size-5" aria-hidden="true" />
              Konsultasi Gratis
            </button>
            <a href="/#kalkulator" className="btn-secondary">
              <Calculator className="size-5" aria-hidden="true" />
              Hitung Estimasi Biaya
            </a>
          </div>
        </div>
        <Photo name={page.photo} loading="eager" className="aspect-video w-full rounded-2xl" />
      </div>
    </section>
  )
}

function Benefits({ page }) {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading title={`Kenapa memilih ${COMPANY_INFO.shortName} untuk ${page.topic}`} />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {page.benefits.map((benefit) => (
            <li key={benefit.title} className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold leading-snug">{benefit.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ServiceList({ page }) {
  const send = useWhatsApp()
  const services = pick(SERVICES[page.category], page.services)
  return (
    <section className="section border-t border-line bg-surface/50">
      <div className="container-page">
        <SectionHeading title="Yang bisa kami kerjakan" />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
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
              <button
                type="button"
                onClick={() => send(buildServiceMessage(service.title), `landing_${service.id}`)}
                className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-4 text-sm font-semibold text-accent hover:text-accent-strong"
              >
                Konsultasikan layanan ini
                <span className="sr-only">: {service.title}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const GRID_BY_COUNT = { 1: 'max-w-md', 2: 'md:grid-cols-2 lg:max-w-4xl', 3: 'lg:grid-cols-3' }

function PackageList({ page }) {
  const items = pick(PACKAGES[page.category], page.packages)
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading title={`Harga ${page.topic}`}>
          Paket untuk kebutuhan yang paling sering kami temui. Isinya masih bisa disesuaikan, dan harga pasti tercantum di penawaran resmi.
        </SectionHeading>
        <div className={`mt-10 grid gap-5 ${GRID_BY_COUNT[items.length] ?? GRID_BY_COUNT[3]}`}>
          {items.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </div>
        <a href="/#kalkulator" className="btn-secondary mt-8 w-full sm:w-auto">
          <Calculator className="size-5" aria-hidden="true" />
          Hitung kisaran biaya sesuai kebutuhan Anda
        </a>
      </div>
    </section>
  )
}

function PageWorks({ page }) {
  const works = pick(WORKS, page.works ?? [])
  if (!works.length && !page.demo && !page.infraWork) return null
  return (
    <section className="section border-t border-line">
      <div className="container-page">
        <SectionHeading title="Hasil karya kami" />
        {page.demo && (
          <a href={DEMO.link.href} className="card mt-10 grid items-center gap-6 overflow-hidden p-5 sm:p-6 lg:grid-cols-2">
            <img src={DEMO.image.src} alt={DEMO.image.alt} width="800" height="450" loading="lazy" decoding="async" className="aspect-video w-full rounded-lg object-cover object-top" />
            <div>
              <p className="tag inline-block">{DEMO.label}</p>
              <h3 className="mt-3 text-xl font-bold leading-snug">{DEMO.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{DEMO.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-accent">
                <MonitorPlay className="size-5" aria-hidden="true" />
                {DEMO.link.label}
              </span>
            </div>
          </a>
        )}
        {works.length > 0 && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {works.map((work) => (
              <article key={work.id} className="card overflow-hidden">
                <img src={work.image.src} alt={work.image.alt} width="800" height="450" loading="lazy" decoding="async" className="aspect-video w-full object-cover object-top" />
                <div className="p-5">
                  <p className="tag inline-block">{work.label}</p>
                  <h3 className="mt-3 text-lg font-bold leading-snug">{work.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{work.description}</p>
                </div>
              </article>
            ))}
          </div>
        )}
        {page.infraWork && (
          <div className="card mt-10 p-5 sm:p-6">
            <h3 className="text-xl font-bold leading-snug">{INFRA_WORK.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{INFRA_WORK.description}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {INFRA_WORK.scope.map(({ label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <Check className="size-5 shrink-0 text-accent" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

function PageFaq({ page }) {
  const items = getPageFaq(page)
  const [openId, setOpenId] = useState(items[0]?.id)
  return (
    <section className="section">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <SectionHeading title={`Pertanyaan seputar ${page.topic}`} />
        <div className="divide-y divide-line border-y border-line">
          {items.map((item) => {
            const open = item.id === openId
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    id={`faq-${item.id}`}
                    aria-expanded={open}
                    aria-controls={`faq-${item.id}-panel`}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full items-start justify-between gap-4 py-5 text-left font-semibold leading-snug text-heading hover:text-accent-strong"
                  >
                    {item.question}
                    <ChevronDown className={`size-5 shrink-0 text-accent transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${item.id}-panel`} role="region" aria-labelledby={`faq-${item.id}`} hidden={!open}>
                  <p className="max-w-prose pb-6 leading-relaxed text-muted">{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ClosingCta({ page }) {
  const send = useWhatsApp()
  return (
    <section className="section border-t border-line bg-band">
      <div className="container-page max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Ceritakan kebutuhan Anda</h2>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          Konsultasi gratis lewat WhatsApp, {COMPANY_INFO.hours.toLowerCase()}. Website dan aplikasi untuk {COMPANY_INFO.webArea.toLowerCase()}, pemasangan di{' '}
          {COMPANY_INFO.siteArea}.
        </p>
        <button type="button" onClick={() => send(buildServiceMessage(page.name), `landing_${page.slug}_bottom`)} className="btn-primary mt-8">
          <MessageCircle className="size-5" aria-hidden="true" />
          Konsultasi {page.name}
        </button>
      </div>
    </section>
  )
}

function OtherPages({ page }) {
  const others = LANDING_PAGES.filter((other) => other.slug !== page.slug)
  return (
    <section className="py-12">
      <div className="container-page">
        <h2 className="text-lg font-bold">Layanan lainnya</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((other) => (
            <li key={other.slug}>
              <a href={`/${other.slug}`} className="btn-secondary min-h-11 py-2 text-sm">
                {other.name}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a href="/" className="btn-secondary min-h-11 py-2 text-sm">
              Semua layanan {COMPANY_INFO.shortName}
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
