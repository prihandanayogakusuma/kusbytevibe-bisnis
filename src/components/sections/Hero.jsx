import { Calculator, CalendarCheck } from 'lucide-react'
import Photo from '../ui/Photo.jsx'

const SYSTEMS = [
  { name: 'Web & App Deployment', status: 'OPTIMAL (24ms)' },
  { name: 'MikroTik Dual-WAN Failover', status: 'ACTIVE' },
  { name: 'NVR IP Camera + UPS Backup', status: '24/7 SECURED' },
]

export default function Hero() {
  return (
    <section id="beranda" className="scroll-mt-20 bg-gradient-to-b from-hero to-canvas">
      <div className="container-page grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:py-24">
        <div>
          <p className="inline-block rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent-strong sm:text-sm">
            One-Stop Digital & Network Infrastructure Partner
          </p>
          <h1 className="mt-6 text-[2rem] font-extrabold leading-[1.15] tracking-tight sm:text-5xl sm:leading-[1.1]">
            Satu Pintu dari Kode Sampai Kabel: Solusi <span className="text-accent">Web & Aplikasi</span> Serta Infrastruktur{' '}
            <span className="text-brand">MikroTik, Cisco & CCTV</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
            Arsitektur rapi, dokumentasi lengkap, dan garansi yang tertulis jelas. Untuk bisnis, kafe, kantor, hingga kawasan pergudangan.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#kalkulator" className="btn-primary">
              <Calculator className="size-5" aria-hidden="true" />
              Hitung Estimasi Biaya
            </a>
            <a href="#kontak" className="btn-secondary">
              <CalendarCheck className="size-5" aria-hidden="true" />
              Jadwalkan Survei / Konsultasi
            </a>
          </div>
        </div>
        <div>
          <Photo
            name="hero"
            srcSet="/images/hero-640.webp 640w, /images/hero.webp 1000w"
            sizes="(min-width: 1024px) 510px, 100vw"
            loading="eager"
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-2xl lg:aspect-square"
          />
          <ul className="relative mx-3 -mt-12 rounded-xl border border-line bg-canvas px-4 py-1 shadow-xl shadow-shade/40 sm:mx-6" aria-label="Contoh tampilan pemantauan sistem">
            {SYSTEMS.map(({ name, status }) => (
              <li key={name} className="flex flex-wrap items-center justify-between gap-x-3 border-b border-line/70 py-2.5 text-sm last:border-0">
                <span className="text-body">{name}</span>
                <span className="flex items-center gap-2 font-mono text-xs font-semibold text-ok">
                  <span className="size-2 rounded-full bg-current" aria-hidden="true" />
                  {status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
