import { COMPANY_INFO, WHATSAPP_NUMBER } from '../data/catalog.js'

export const PREFERENCES = ['Konsultasi Online', 'Survei Lokasi']

export const formatTimestamp = (date = new Date()) =>
  `${new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Jakarta' }).format(date)} WIB`

export const buildWhatsAppUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

/** Format pesan lead sesuai PRD 5.2. Dipakai kalkulator dan form. */
export function buildLeadMessage({ name, business, location, category, details = [], estimate, preference, date }) {
  const identity = [name, business].map((part) => part?.trim()).filter(Boolean).join(' / ')
  return [
    `Halo ${COMPANY_INFO.name}, saya ingin konsultasi proyek:`,
    '',
    `*Nama / Bisnis:* ${identity || '-'}`,
    `*Lokasi:* ${location?.trim() || '-'}`,
    `*Kategori:* ${category}`,
    '*Rincian Kebutuhan:*',
    ...(details.length ? details : ['Belum ditentukan']).map((item) => `- ${item}`),
    `*Estimasi Sistem:* ${estimate || 'Belum dihitung'}`,
    `*Preferensi:* ${preference}`,
    `*Waktu Request:* ${formatTimestamp(date)}`,
    '',
    'Mohon info jadwal diskusi selanjutnya. Terima kasih.',
  ].join('\n')
}

export const buildGeneralMessage = () =>
  `Halo ${COMPANY_INFO.name}, saya ingin konsultasi gratis mengenai kebutuhan website/aplikasi atau jaringan/CCTV. Terima kasih.`

export const buildServiceMessage = (serviceName) =>
  `Halo ${COMPANY_INFO.name}, saya ingin konsultasi gratis tentang *${serviceName}*. Terima kasih.`

export const buildPackageMessage = (packageName, price) =>
  `Halo ${COMPANY_INFO.name}, saya tertarik dengan *${packageName}* (${price}). Mohon info detail dan jadwal pengerjaannya. Terima kasih.`

/**
 * Membuka WhatsApp di tab baru. Mengembalikan false jika pop-up diblokir.
 * `noopener` sengaja tidak dipakai sebagai fitur window: window.open akan selalu
 * mengembalikan null, sehingga pemblokiran tidak bisa dideteksi.
 */
export function openWhatsApp(message) {
  const tab = window.open(buildWhatsAppUrl(message), '_blank')
  if (!tab) return false
  tab.opener = null
  return true
}

export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Cadangan untuk HTTP biasa atau browser lama.
    const area = document.createElement('textarea')
    area.value = text
    area.style.cssText = 'position:fixed;opacity:0'
    document.body.append(area)
    area.select()
    try {
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      area.remove()
    }
  }
}
