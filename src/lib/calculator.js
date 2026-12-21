import { CALCULATOR_CONFIG } from '../data/catalog.js'

export const formatRupiah = (value) => `Rp ${Math.round(value).toLocaleString('id-ID')}`

export const formatRange = (min, max) =>
  min === max ? formatRupiah(min) : `${formatRupiah(min)} - ${formatRupiah(max)}`

export const formatDuration = ({ minDays, maxDays }) =>
  minDays === maxDays ? `${minDays} hari kerja` : `${minDays}–${maxDays} hari kerja`

const QUOTE_ONLY = 'Dihitung di penawaran'

/** Teks estimasi lengkap, termasuk bila ada item yang tarifnya belum ditetapkan. */
export function formatEstimate({ minPrice, maxPrice, hasQuoteItem }) {
  if (maxPrice === 0) return QUOTE_ONLY
  return formatRange(minPrice, maxPrice) + (hasQuoteItem ? ' (belum termasuk Cisco)' : '')
}

const clamp = (value, { min, max }) => Math.min(max, Math.max(min, Number(value) || 0))

const line = (label, [min, max], kind) => ({ label, min, max, kind })

function summarize(lines, days) {
  const sum = (key) => Math.round(lines.reduce((total, item) => total + item[key], 0))
  const isEmpty = lines.length === 0
  // Dibulatkan 6 desimal dulu supaya galat floating point tidak menambah satu hari.
  const roundUp = (value) => (isEmpty ? 0 : Math.max(1, Math.ceil(Number(value.toFixed(6)))))
  return {
    lines,
    isEmpty,
    hasQuoteItem: lines.some((item) => item.quoteOnly),
    minPrice: sum('min'),
    maxPrice: sum('max'),
    minDays: roundUp(days[0]),
    maxDays: roundUp(days[1]),
  }
}

export function calculateWeb(input, config = CALCULATOR_CONFIG.web) {
  const type = config.types[input.webType]
  const pages = clamp(input.pages, config.pages)
  const extraPages = Math.max(0, pages - config.pages.included)
  const lines = [line(`${type.label} (${pages - extraPages} halaman/modul)`, type.price, 'Jasa')]
  let days = [...type.days]

  if (extraPages > 0) {
    lines.push(line(`Tambahan ${extraPages} halaman/modul`, config.pages.price.map((p) => p * extraPages), 'Jasa'))
    days = days.map((d, i) => d + config.pages.days[i] * extraPages)
  }

  for (const [key, feature] of Object.entries(config.features)) {
    if (!input.features[key]) continue
    lines.push(line(feature.label, feature.price, 'Jasa'))
    days = days.map((d, i) => d + feature.days[i])
  }

  if (input.urgency) {
    const { label, surcharge, durationFactor } = config.urgency
    const share = (key) => Math.round(lines.reduce((total, item) => total + item[key], 0) * surcharge)
    lines.push(line(`${label} (+${Math.round(surcharge * 100)}%)`, [share('min'), share('max')], 'Jasa'))
    days = days.map((d) => d * durationFactor)
  }

  return summarize(lines, days)
}

export function calculateInfra(input, config = CALCULATOR_CONFIG.infra) {
  const points = clamp(input.cctvPoints, config.cctv)
  const meters = clamp(input.cableMeters, config.cable)
  const lines = []
  let days = [0, 0]
  const addDays = (extra) => {
    days = days.map((d, i) => d + extra[i])
  }

  if (points > 0) {
    if (input.includeHardware) {
      const res = config.cctv.resolutions[input.cctvResolution]
      const tier = res.recorderTiers.find(({ upTo }) => points <= upTo)
      lines.push(line(res.recorder, tier.price, 'Perangkat'))
      lines.push(line(`${points} titik CCTV ${res.label}`, res.pricePerPoint.map((p) => p * points), 'Perangkat + jasa'))
    } else {
      const { label, pricePerPoint } = config.cctv.laborOnly
      lines.push(line(`${points} titik CCTV (${label.toLowerCase()})`, pricePerPoint.map((p) => p * points), 'Jasa'))
    }
    addDays(config.cctv.daysPerPoint.map((d) => d * points))
  }

  if (input.mikrotikTier !== 'none') {
    const tier = config.mikrotik[input.mikrotikTier]
    lines.push(line(`MikroTik ${tier.label}: ${tier.hint}`, tier.price, 'Jasa'))
    addDays(tier.days)
  }

  if (input.addCisco) {
    const { label, price, days: ciscoDays } = config.cisco
    if (price) {
      lines.push(line(label, price, 'Jasa'))
      addDays(ciscoDays ?? [0, 0])
    } else {
      lines.push({ ...line(label, [0, 0], QUOTE_ONLY), quoteOnly: true })
    }
  }

  if (meters > 0) {
    lines.push(line(`Tarikan kabel LAN/FO ${meters} meter`, config.cable.pricePerMeter.map((p) => p * meters), 'Material + jasa'))
    addDays(config.cable.daysPerMeter.map((d) => d * meters))
  }

  if (input.addUps) lines.push(line(config.ups.label, config.ups.price, 'Perangkat'))

  return summarize(lines, days)
}

/** Asumsi yang ditampilkan di panel hasil, mengikuti pilihan pengguna. */
export function getAssumptions(mode, input) {
  if (mode === 'web') {
    return {
      included: ['Desain dan pengembangan sesuai pilihan', 'Tampilan responsif di HP dan desktop', 'Serah terima source code dan panduan admin'],
      excluded: ['Pajak', 'Domain, hosting, dan biaya layanan pihak ketiga', 'Produksi foto, video, dan penulisan konten'],
    }
  }
  const included = ['Instalasi, pengaturan, dan uji coba', 'Diagram topologi dan akun admin']
  const excluded = ['Pajak']
  if (input.cctvPoints > 0) {
    const target = input.includeHardware ? included : excluded
    target.unshift('Kamera, perekam, dan hard disk')
  }
  if (input.mikrotikTier !== 'none' || input.addCisco) excluded.unshift('Unit router, switch, dan access point (dirinci di BoQ)')
  return { included, excluded }
}
