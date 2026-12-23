import { FileCheck, KeyRound, Network, ShieldCheck } from 'lucide-react'

const PILLARS = [
  { icon: KeyRound, title: '100% Hak Milik Klien', text: 'Akses penuh source code, domain, dan akun NVR/router.' },
  { icon: Network, title: 'Dokumentasi Topologi & Manual', text: 'Diagram jaringan dan panduan admin lengkap.' },
  { icon: ShieldCheck, title: 'Garansi Resmi & SLA Support', text: 'Garansi perangkat 1 tahun dan maintenance aplikasi.' },
  { icon: FileCheck, title: 'Invoice & Penawaran Resmi (BoQ)', text: 'Transparan untuk kebutuhan B2B dan instansi.' },
]

/** `subject` di tengah kalimat, misalnya 'jasa pasang CCTV'. */
export default function TrustStrip({ subject = 'jasa website' }) {
  return (
    <section aria-labelledby="jaminan" className="border-y border-line bg-surface/50">
      <div className="container-page py-8">
        <h2 id="jaminan" className="mb-6 text-sm font-semibold text-muted">
          {subject.charAt(0).toUpperCase() + subject.slice(1)} terpercaya dimulai dari jaminan yang tertulis:
        </h2>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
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
      </div>
    </section>
  )
}
