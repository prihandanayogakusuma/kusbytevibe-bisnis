import { FileCheck, KeyRound, Network, ShieldCheck } from 'lucide-react'

const PILLARS = [
  { icon: KeyRound, title: '100% Hak Milik Klien', text: 'Akses penuh source code, domain, dan akun NVR/router.' },
  { icon: Network, title: 'Dokumentasi Topologi & Manual', text: 'Diagram jaringan dan panduan admin lengkap.' },
  { icon: ShieldCheck, title: 'Garansi Resmi & SLA Support', text: 'Garansi perangkat 1 tahun dan maintenance aplikasi.' },
  { icon: FileCheck, title: 'Invoice & Penawaran Resmi (BoQ)', text: 'Transparan untuk kebutuhan B2B dan instansi.' },
]

export default function TrustStrip() {
  return (
    <section aria-label="Jaminan layanan" className="border-y border-line bg-surface/50">
      <ul className="container-page grid gap-x-8 gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-3">
            <Icon className="mt-0.5 size-6 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-bold leading-snug text-heading">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
