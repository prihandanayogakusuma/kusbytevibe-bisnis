import SectionHeading from '../ui/SectionHeading.jsx'

const STEPS = [
  { title: 'Konsultasi & Survei Lokasi', text: 'Pemetaan kebutuhan dan titik instalasi.' },
  { title: 'Proposal & BoQ Transparan', text: 'Rincian biaya perangkat, jasa, dan timeline.' },
  { title: 'Development / Instalasi Rapi', text: 'Coding berstandar industri dan penarikan kabel terstruktur.' },
  { title: 'UAT & Handover Dokumentasi', text: 'Uji coba bersama, lalu penyerahan akses penuh dan topologi.' },
  { title: 'Garansi & Maintenance Support', text: 'Dukungan teknis responsif setelah proyek selesai.' },
]

export default function Process() {
  return (
    <section id="proses" className="section border-y border-line bg-surface/50">
      <div className="container-page">
        <SectionHeading title="Lima tahap, tanpa kejutan di tengah jalan">Anda tahu apa yang dikerjakan, berapa biayanya, dan apa yang diterima di setiap tahap.</SectionHeading>
        <ol className="mt-10 lg:grid lg:grid-cols-5 lg:gap-6">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative flex gap-4 pb-8 last:pb-0 lg:block lg:pb-0">
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-5 top-10 w-0.5 bg-accent/40 lg:-right-6 lg:bottom-auto lg:left-10 lg:top-5 lg:h-0.5 lg:w-auto"
                />
              )}
              <span
                aria-hidden="true"
                className="relative grid size-10 shrink-0 place-items-center rounded-lg border border-accent bg-canvas font-bold text-accent-strong"
              >
                {index + 1}
              </span>
              <div className="pt-1.5 lg:pt-5">
                <h3 className="text-lg font-bold leading-snug">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
