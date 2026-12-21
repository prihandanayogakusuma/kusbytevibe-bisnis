import test from 'node:test'
import assert from 'node:assert/strict'
import { buildLeadMessage, buildWhatsAppUrl } from './whatsapp.js'
import { WHATSAPP_NUMBER } from '../data/catalog.js'

const lead = {
  name: ' Budi ',
  business: 'Kopi & Kode',
  location: 'Depok / Beji',
  category: 'MikroTik & CCTV',
  details: ['4 titik CCTV', 'UPS'],
  estimate: 'Rp 4.900.000 - Rp 5.800.000',
  preference: 'Survei Lokasi',
  date: new Date('2026-01-05T03:30:00Z'),
}

test('pesan mengikuti format PRD', () => {
  assert.equal(
    buildLeadMessage(lead),
    `Halo KusByteVibe Solutions, saya ingin konsultasi proyek:

*Nama / Bisnis:* Budi / Kopi & Kode
*Lokasi:* Depok / Beji
*Kategori:* MikroTik & CCTV
*Rincian Kebutuhan:*
- 4 titik CCTV
- UPS
*Estimasi Sistem:* Rp 4.900.000 - Rp 5.800.000
*Preferensi:* Survei Lokasi
*Waktu Request:* 5 Januari 2026 pukul 10.30 WIB

Mohon info jadwal diskusi selanjutnya. Terima kasih.`,
  )
})

test('URL terenkode dan bisa dikembalikan utuh', () => {
  const message = buildLeadMessage(lead)
  const url = new URL(buildWhatsAppUrl(message))
  assert.equal(url.origin + url.pathname, `https://wa.me/${WHATSAPP_NUMBER}`)
  assert.equal(url.searchParams.get('text'), message)
})
