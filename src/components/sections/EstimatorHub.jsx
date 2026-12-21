import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Clock, Minus, Send } from 'lucide-react'
import CopyButton from '../ui/CopyButton.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Tabs, { tabPanelProps } from '../ui/Tabs.jsx'
import { useWhatsApp } from '../WhatsAppProvider.jsx'
import { CALCULATOR_CONFIG, CATEGORY_LABELS } from '../../data/catalog.js'
import { calculateInfra, calculateWeb, formatDuration, formatEstimate, formatRange, formatRupiah, getAssumptions } from '../../lib/calculator.js'
import { getMaxSaving } from '../../lib/promo.js'
import { PREFERENCES, buildLeadMessage } from '../../lib/whatsapp.js'
import { trackEvent } from '../../lib/analytics.js'

const { web: WEB, infra: INFRA } = CALCULATOR_CONFIG
const TABS = [
  { id: 'web', label: 'Web & Aplikasi' },
  { id: 'infra', label: 'MikroTik, Cisco & CCTV' },
]

export default function EstimatorHub({ mode, onModeChange, lead, onLeadChange }) {
  const [web, setWeb] = useState(WEB.defaults)
  const [infra, setInfra] = useState(INFRA.defaults)
  const input = mode === 'web' ? web : infra
  const result = useMemo(() => (mode === 'web' ? calculateWeb(web) : calculateInfra(infra)), [mode, web, infra])

  // Dilacak setelah pengguna berhenti menggeser, bukan di setiap perubahan slider.
  const initial = useRef({ web, infra })
  useEffect(() => {
    if (web === initial.current.web && infra === initial.current.infra) return
    const timer = setTimeout(
      () => trackEvent('estimator_calculate', { mode, minPrice: result.minPrice, maxPrice: result.maxPrice }),
      800,
    )
    return () => clearTimeout(timer)
  }, [mode, web, infra, result])

  return (
    <section id="kalkulator" className="section border-y border-line bg-band">
      <div className="container-page">
        <SectionHeading title="Hitung kisaran biayanya sekarang">
          Geser dan pilih sesuai kebutuhan. Rentang harga dan durasi langsung menyesuaikan, dengan jasa dan perangkat dirinci terpisah.
        </SectionHeading>
        <div className="mt-8">
          <Tabs id="kalkulator" label="Mode kalkulator" items={TABS} value={mode} onChange={onModeChange} />
        </div>
        <div {...tabPanelProps('kalkulator', mode)} className="mt-6 grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0">
            <div className="space-y-8 rounded-xl border border-line bg-surface/80 p-4 sm:p-6">
              {mode === 'web' ? (
                <WebInputs value={web} onChange={(patch) => setWeb({ ...web, ...patch })} />
              ) : (
                <InfraInputs value={infra} onChange={(patch) => setInfra({ ...infra, ...patch })} />
              )}
            </div>
            {/* Di HP, total tetap terlihat selama pengguna mengubah pilihan. */}
            <div aria-hidden="true" className="sticky bottom-3 z-30 mr-[4.25rem] mt-3 rounded-lg border border-accent/40 bg-surface px-3 py-2.5 lg:hidden">
              <p className="text-xs text-muted">Estimasi</p>
              <p className="text-sm font-bold tabular-nums text-heading">
                {result.isEmpty ? 'Belum ada pilihan' : formatEstimate(result)}
              </p>
            </div>
          </div>
          <ResultPanel mode={mode} input={input} result={result} lead={lead} onLeadChange={onLeadChange} />
        </div>
      </div>
    </section>
  )
}

function WebInputs({ value, onChange }) {
  const { pages, features, types, urgency } = WEB
  const extra = value.pages - pages.included
  return (
    <>
      <Choices legend="Jenis produk" name="webType" value={value.webType} onChange={(webType) => onChange({ webType })}>
        {Object.entries(types).map(([id, type]) => ({ id, label: type.label, hint: `${formatRange(...type.price)}, ${type.days.join('\u2060–\u2060')}\u00a0hari` }))}
      </Choices>
      <Slider
        id="pages"
        label="Jumlah halaman / modul"
        unit="halaman"
        config={pages}
        value={value.pages}
        onChange={(next) => onChange({ pages: next })}
        note={extra > 0 ? `${pages.included} termasuk harga dasar, ${extra} tambahan` : `Sampai ${pages.included} halaman sudah termasuk harga dasar`}
      />
      <fieldset>
        <legend className="mb-3 font-bold text-heading">Fitur & integrasi tambahan</legend>
        <div className="grid gap-2">
          {Object.entries(features).map(([id, feature]) => (
            <Checkbox
              key={id}
              label={feature.label}
              hint={`+${formatRange(...feature.price)}`}
              checked={value.features[id]}
              onChange={(checked) => onChange({ features: { ...value.features, [id]: checked } })}
            />
          ))}
          <Checkbox
            label={urgency.label}
            hint={`+${Math.round(urgency.surcharge * 100)}% dari total, pengerjaan lebih singkat`}
            checked={value.urgency}
            onChange={(checked) => onChange({ urgency: checked })}
          />
        </div>
      </fieldset>
    </>
  )
}

function InfraInputs({ value, onChange }) {
  const { cctv, mikrotik, cisco, cable, ups } = INFRA
  return (
    <>
      <Slider
        id="cctvPoints"
        label="Jumlah titik kamera CCTV"
        unit="titik"
        config={cctv}
        value={value.cctvPoints}
        onChange={(cctvPoints) => onChange({ cctvPoints })}
      />
      {value.cctvPoints > 0 && (
        <>
          <Choices
            legend="Paket pengerjaan CCTV"
            name="includeHardware"
            columns
            value={value.includeHardware ? 'full' : 'labor'}
            onChange={(id) => onChange({ includeHardware: id === 'full' })}
          >
            {[
              { id: 'full', label: 'Perangkat lengkap + jasa pasang' },
              { id: 'labor', label: cctv.laborOnly.label, hint: `${formatRange(...cctv.laborOnly.pricePerPoint)} / titik` },
            ]}
          </Choices>
          {value.includeHardware && (
            <Choices
              legend="Resolusi kamera"
              name="cctvResolution"
              columns
              value={value.cctvResolution}
              onChange={(cctvResolution) => onChange({ cctvResolution })}
            >
              {Object.entries(cctv.resolutions).map(([id, res]) => ({
                id,
                label: res.label,
                hint: `${formatRange(...res.pricePerPoint)} / titik, ${res.recorder} mulai ${formatRupiah(res.recorderTiers[0].price[0])}`,
              }))}
            </Choices>
          )}
        </>
      )}
      <Choices legend="Konfigurasi router MikroTik" name="mikrotikTier" value={value.mikrotikTier} onChange={(mikrotikTier) => onChange({ mikrotikTier })}>
        {Object.entries(mikrotik).map(([id, tier]) => ({
          id,
          label: tier.label,
          hint: tier.price[1] > 0 ? `${tier.hint}. +${formatRange(...tier.price)}` : tier.hint,
        }))}
      </Choices>
      <Checkbox
        label={cisco.label}
        hint={`${cisco.hint}. ${cisco.price ? `+${formatRange(...cisco.price)}` : 'Biaya dihitung di penawaran'}`}
        checked={value.addCisco}
        onChange={(addCisco) => onChange({ addCisco })}
      />
      <Slider
        id="cableMeters"
        label="Panjang kabel LAN / fiber optic"
        unit="meter"
        config={cable}
        value={value.cableMeters}
        onChange={(cableMeters) => onChange({ cableMeters })}
        note={`${formatRange(...cable.pricePerMeter)} per meter`}
      />
      <Checkbox
        label={ups.label}
        hint={`Tetap hidup saat mati lampu. +${formatRange(...ups.price)}`}
        checked={value.addUps}
        onChange={(addUps) => onChange({ addUps })}
      />
    </>
  )
}

function ResultPanel({ mode, input, result, lead, onLeadChange }) {
  const send = useWhatsApp()
  const [showErrors, setShowErrors] = useState(false)
  const nameRef = useRef(null)
  const locationRef = useRef(null)
  const assumptions = getAssumptions(mode, input)

  const getMessage = () =>
    buildLeadMessage({
      ...lead,
      category: CATEGORY_LABELS[mode],
      details: result.lines.map((item) => (item.quoteOnly ? `${item.label} (${item.kind.toLowerCase()})` : item.label)),
      estimate: result.maxPrice > 0 ? `${formatEstimate(result)}, ${formatDuration(result)}` : formatEstimate(result),
    })

  const handleSubmit = (event) => {
    event.preventDefault()
    const invalid = !lead.name.trim() ? nameRef : !lead.location.trim() ? locationRef : null
    setShowErrors(Boolean(invalid))
    if (invalid) return invalid.current.focus()
    send(getMessage(), `estimator_${mode}`)
  }

  return (
    <div className="min-w-0 rounded-xl border border-accent/40 bg-surface p-4 sm:p-6 lg:sticky lg:top-24">
      <h3 className="text-base font-semibold text-body">Rentang estimasi biaya</h3>
      {result.isEmpty ? (
        <p className="mt-3 text-lg font-semibold text-heading">Pilih minimal satu kebutuhan untuk melihat estimasi.</p>
      ) : result.maxPrice === 0 ? (
        <p data-testid="estimate" className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-heading">
          {formatEstimate(result)}
        </p>
      ) : (
        <div aria-live="polite">
          <p data-testid="estimate" className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-heading tabular-nums sm:text-3xl">
            <span className="whitespace-nowrap">{formatRupiah(result.minPrice)}</span>
            {result.maxPrice !== result.minPrice && (
              <>
                {' – '}
                <span className="whitespace-nowrap">{formatRupiah(result.maxPrice)}</span>
              </>
            )}
          </p>
          <p className="mt-2 flex items-center gap-2 text-accent-strong">
            <Clock className="size-4" aria-hidden="true" />
            Sekitar {formatDuration(result)}
          </p>
          {result.hasQuoteItem && <p className="mt-1 text-sm text-muted">Belum termasuk Cisco, yang dihitung di penawaran.</p>}
        </div>
      )}

      {getMaxSaving() > 0 && (
        <p className="mt-3 text-sm text-body">
          Kebutuhannya standar?{' '}
          <a href="#harga" className="font-semibold text-accent underline underline-offset-2 hover:text-accent-strong">
            Paket promo bisa lebih hemat
          </a>
        </p>
      )}

      {!result.isEmpty && (
        <ul className="mt-5 divide-y divide-line border-y border-line text-sm">
          {result.lines.map((item) => (
            <li key={item.label} className="py-2.5">
              <span className="text-heading">{item.label}</span>
              <span className="mt-0.5 flex flex-wrap justify-between gap-x-3 text-muted">
                <span>{item.kind}</span>
                {!item.quoteOnly && <span className="tabular-nums">{formatRange(item.min, item.max)}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
        <Assumptions title="Termasuk" items={assumptions.included} icon={Check} iconClass="text-ok" />
        <Assumptions title="Belum termasuk" items={assumptions.excluded} icon={Minus} iconClass="text-muted" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-3 border-t border-line pt-5">
        <TextField
          ref={nameRef}
          id="estimator-name"
          label="Nama / bisnis"
          autoComplete="name"
          value={lead.name}
          onChange={(name) => onLeadChange({ name })}
          error={showErrors && !lead.name.trim() && 'Isi nama atau nama bisnis Anda.'}
        />
        <TextField
          ref={locationRef}
          id="estimator-location"
          label="Kota / kecamatan"
          autoComplete="address-level2"
          value={lead.location}
          onChange={(location) => onLeadChange({ location })}
          error={showErrors && !lead.location.trim() && 'Isi lokasi proyek agar jadwal bisa disiapkan.'}
        />
        <Choices legend="Preferensi" name="estimator-preference" columns value={lead.preference} onChange={(preference) => onLeadChange({ preference })}>
          {PREFERENCES.map((label) => ({ id: label, label }))}
        </Choices>
        <button type="submit" disabled={result.isEmpty} className="btn-primary w-full">
          <Send className="size-5 shrink-0" aria-hidden="true" />
          Kirim Brief Estimasi ke WhatsApp
        </button>
        <CopyButton text={getMessage} label="Salin Rincian" className="btn-secondary w-full" disabled={result.isEmpty} />
      </form>
    </div>
  )
}

function Assumptions({ title, items, icon: Icon, iconClass }) {
  return (
    <div>
      <h4 className="font-semibold text-heading">{title}</h4>
      <ul className="mt-2 space-y-1.5 text-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <Icon className={`mt-0.5 size-4 shrink-0 ${iconClass}`} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function TextField({ id, label, error, onChange, optional, ref, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-heading">
        {label}
        {optional && <span className="font-normal text-muted"> (opsional)</span>}
      </label>
      <input
        ref={ref}
        id={id}
        className="field"
        required={!optional}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

/** Grup radio. `children` berupa array { id, label, hint }. */
export function Choices({ legend, name, value, onChange, columns, children }) {
  return (
    <fieldset>
      <legend className="mb-3 font-bold text-heading">{legend}</legend>
      <div className={`grid gap-2 ${columns ? 'sm:grid-cols-2' : ''}`}>
        {children.map((option) => (
          <label key={option.id} className="choice">
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="mt-0.5 size-5 shrink-0 accent-accent focus:outline-none"
            />
            <OptionText {...option} />
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Checkbox({ label, hint, checked, onChange }) {
  return (
    <label className="choice">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 size-5 shrink-0 accent-accent focus:outline-none"
      />
      <OptionText label={label} hint={hint} />
    </label>
  )
}

function OptionText({ label, hint }) {
  return (
    <span className="min-w-0">
      <span className="block font-semibold leading-snug text-heading">{label}</span>
      {hint && <span className="mt-0.5 block text-sm leading-snug text-muted">{hint}</span>}
    </span>
  )
}

function Slider({ id, label, unit, config, value, onChange, note }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-bold text-heading">
          {label}
        </label>
        <output htmlFor={id} className="shrink-0 text-lg font-bold tabular-nums text-accent-strong">
          {value} {unit}
        </output>
      </div>
      <input
        type="range"
        id={id}
        min={config.min}
        max={config.max}
        step={config.step ?? 1}
        value={value}
        aria-valuetext={`${value} ${unit}`}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 h-11 w-full cursor-pointer accent-accent"
      />
      <div className="flex justify-between text-sm text-muted">
        <span>{config.min}</span>
        {note && <span className="px-3 text-center">{note}</span>}
        <span>{config.max}</span>
      </div>
    </div>
  )
}
