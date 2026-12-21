import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { FAQ } from '../../data/faq.js'

export default function Faq() {
  const [openId, setOpenId] = useState(FAQ[0]?.id)

  return (
    <section id="faq" className="section">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <SectionHeading title="Yang biasanya ditanyakan sebelum mulai">Belum terjawab? Tulis di form konsultasi di bawah.</SectionHeading>
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map((item) => {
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
