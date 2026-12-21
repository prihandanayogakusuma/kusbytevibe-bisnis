import { useRef, useState } from 'react'
import { Clock, MapPin, Send } from 'lucide-react'
import CopyButton from '../ui/CopyButton.jsx'
import Photo from '../ui/Photo.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { Choices, TextField } from './EstimatorHub.jsx'
import { useWhatsApp } from '../WhatsAppProvider.jsx'
import { CATEGORY_LABELS, COMPANY_INFO, SERVICES } from '../../data/catalog.js'
import { PREFERENCES, buildLeadMessage } from '../../lib/whatsapp.js'
import { trackEvent } from '../../lib/analytics.js'

const PREFERENCE_LABELS = { 'Survei Lokasi': 'Jadwalkan Survei Lokasi' }

function describeService(id) {
  for (const [category, services] of Object.entries(SERVICES)) {
    const service = services.find((item) => item.id === id)
    if (service) return { category: CATEGORY_LABELS[category], title: service.title }
  }
  return { category: Object.values(CATEGORY_LABELS).join(' + '), title: 'Belum yakin, butuh rekomendasi' }
}

export default function LeadForm({ lead, onLeadChange, service, onServiceChange }) {
  const send = useWhatsApp()
  const [business, setBusiness] = useState('')
  const [notes, setNotes] = useState('')
  const [showErrors, setShowErrors] = useState(false)
  const nameRef = useRef(null)
  const locationRef = useRef(null)

  const getMessage = () => {
    const { category, title } = describeService(service)
    const details = [title]
    if (notes.trim()) details.push(`Catatan: ${notes.trim()}`)
    return buildLeadMessage({ ...lead, business, category, details })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const invalid = !lead.name.trim() ? nameRef : !lead.location.trim() ? locationRef : null
    setShowErrors(Boolean(invalid))
    if (invalid) return invalid.current.focus()
    trackEvent('form_submit', { service: service || 'unsure', preference: lead.preference })
    send(getMessage(), 'lead_form')
  }

  return (
    <section id="kontak" className="section border-t border-line bg-band">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
        <div>
          <SectionHeading title="Ceritakan kebutuhan Anda">
            Isi singkat saja. Ringkasannya otomatis tersusun di WhatsApp, Anda tinggal menekan kirim.
          </SectionHeading>
          <ul className="mt-6 space-y-3">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                Website dan aplikasi: {COMPANY_INFO.webArea}
                <br />
                Survei dan instalasi: {COMPANY_INFO.siteArea}
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              {COMPANY_INFO.hours}
            </li>
          </ul>
          <Photo name="konsultasi" className="mt-8 aspect-[3/2] w-full rounded-2xl" />
        </div>
        <form onSubmit={handleSubmit} noValidate className="grid min-w-0 gap-5 rounded-xl border border-line bg-surface p-4 sm:grid-cols-2 sm:p-6">
          <TextField
            ref={nameRef}
            id="name"
            label="Nama Lengkap"
            autoComplete="name"
            value={lead.name}
            onChange={(name) => onLeadChange({ name })}
            error={showErrors && !lead.name.trim() && 'Isi nama Anda.'}
          />
          <TextField id="business" label="Nama Bisnis / Instansi" optional autoComplete="organization" value={business} onChange={setBusiness} />
          <TextField
            ref={locationRef}
            id="location"
            label="Kota / Kecamatan Lokasi Proyek"
            autoComplete="address-level2"
            placeholder="Contoh: Depok, Beji"
            value={lead.location}
            onChange={(location) => onLeadChange({ location })}
            error={showErrors && !lead.location.trim() && 'Isi lokasi proyek agar jadwal bisa disiapkan.'}
          />
          <div>
            <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-heading">
              Layanan yang Dibutuhkan
            </label>
            <select id="service" className="field" value={service} onChange={(event) => onServiceChange(event.target.value)}>
              <option value="">Belum yakin, butuh rekomendasi</option>
              {Object.entries(SERVICES).map(([category, services]) => (
                <optgroup key={category} label={CATEGORY_LABELS[category]}>
                  {services.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <Choices legend="Kebutuhan Pertemuan" name="preference" columns value={lead.preference} onChange={(preference) => onLeadChange({ preference })}>
              {PREFERENCES.map((id) => ({ id, label: PREFERENCE_LABELS[id] ?? id }))}
            </Choices>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="notes" className="mb-1.5 block text-sm font-semibold text-heading">
              Catatan Tambahan <span className="font-normal text-muted">(opsional)</span>
            </label>
            <textarea id="notes" rows="4" className="field" value={notes} onChange={(event) => setNotes(event.target.value)} />
          </div>
          <button type="submit" className="btn-primary">
            <Send className="size-5 shrink-0" aria-hidden="true" />
            Kirim lewat WhatsApp
          </button>
          <CopyButton text={getMessage} label="Salin Teks" />
        </form>
      </div>
    </section>
  )
}
