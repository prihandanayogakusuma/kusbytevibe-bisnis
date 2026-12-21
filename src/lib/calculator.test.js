import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateInfra, calculateWeb, formatDuration, formatEstimate, formatRange, formatRupiah } from './calculator.js'
import { CALCULATOR_CONFIG, PACKAGES } from '../data/catalog.js'

const web = (over = {}) => calculateWeb({ ...CALCULATOR_CONFIG.web.defaults, ...over })
const infra = (over = {}) => calculateInfra({ ...CALCULATOR_CONFIG.infra.defaults, ...over })
const noFeatures = { payment: false, seo: false, auth: false }
const emptyInfra = { cctvPoints: 0, cableMeters: 0, mikrotikTier: 'none', addUps: false }
const price = (r) => [r.minPrice, r.maxPrice]
const days = (r) => [r.minDays, r.maxDays]

test('web: harga dan durasi dasar tiap produk', () => {
  const expected = {
    compro: [[1_500_000, 2_500_000], [5, 7]],
    ecommerce: [[3_500_000, 5_000_000], [10, 14]],
    webapp: [[6_000_000, 9_500_000], [21, 30]],
  }
  for (const [webType, [p, d]] of Object.entries(expected)) {
    const result = web({ webType, features: noFeatures })
    assert.deepEqual(price(result), p)
    assert.deepEqual(days(result), d)
  }
})

test('web: default sudah termasuk SEO', () => assert.deepEqual(price(web()), [1_900_000, 3_100_000]))

test('web: halaman di bawah 5 tidak mengurangi, di atas 5 menambah', () => {
  assert.deepEqual(price(web({ pages: 3, features: noFeatures })), [1_500_000, 2_500_000])
  assert.deepEqual(price(web({ pages: 6, features: noFeatures })), [1_650_000, 2_750_000])
  assert.deepEqual(price(web({ pages: 25, features: noFeatures })), [4_500_000, 7_500_000])
})

test('web: semua fitur + express 15% dari total', () => {
  const result = web({ webType: 'ecommerce', pages: 10, features: { payment: true, seo: true, auth: true }, urgency: true })
  // min 3,5 + 0,75 + 0,9 + 0,4 + 0,8 = 6,35 jt; max 5 + 1,25 + 1,2 + 0,6 + 1,2 = 9,25 jt
  assert.deepEqual(price(result), [7_302_500, 10_637_500])
})

test('web: express mempersingkat durasi', () => {
  assert.deepEqual(days(web({ webType: 'webapp', features: noFeatures, urgency: true })), [16, 23])
})

test('infra: default 4 titik 2MP + kabel 50 m', () => {
  assert.deepEqual(price(infra()), [1_600_000 + 2_600_000 + 600_000, 2_000_000 + 3_200_000 + 900_000])
})

test('infra: 4MP, MikroTik enterprise, UPS', () => {
  const result = infra({ cctvPoints: 8, cctvResolution: '4mp', mikrotikTier: 'enterprise', cableMeters: 0, addUps: true })
  assert.deepEqual(price(result), [14_550_000, 18_700_000])
})

test('infra: perekam mengikuti jumlah kamera, dan setiap jumlah punya tarif', () => {
  const { min, max, resolutions } = CALCULATOR_CONFIG.infra.cctv
  const at = (cctvPoints) => infra({ cctvPoints, cableMeters: 0 })
  assert.equal(at(5).minPrice - at(4).minPrice, 1_400_000 + 650_000)
  for (const cctvResolution of Object.keys(resolutions)) {
    for (let points = min + 1, previous = 0; points <= max; points++) {
      const { minPrice, maxPrice } = infra({ cctvPoints: points, cctvResolution, cableMeters: 0 })
      assert.ok(minPrice > previous && maxPrice > minPrice)
      previous = minPrice
    }
  }
})

test('infra: jasa saja tanpa biaya perekam', () => {
  assert.deepEqual(price(infra({ includeHardware: false, cableMeters: 0 })), [800_000, 1_200_000])
})

test('infra: 0 titik tidak menagih perekam; semua kosong bernilai nol', () => {
  assert.deepEqual(price(infra({ ...emptyInfra, mikrotikTier: 'basic' })), [1_000_000, 1_600_000])
  const none = infra(emptyInfra)
  assert.equal(none.isEmpty, true)
  assert.deepEqual([...price(none), ...days(none)], [0, 0, 0, 0])
})

test('infra: Cisco tanpa tarif masuk rincian tanpa mengubah harga', () => {
  const result = infra({ addCisco: true })
  assert.deepEqual(price(result), price(infra()))
  assert.equal(formatEstimate(result), 'Rp 4.800.000 - Rp 6.100.000 (belum termasuk Cisco)')
  const only = infra({ ...emptyInfra, addCisco: true })
  assert.equal(only.isEmpty, false)
  assert.equal(formatEstimate(only), 'Dihitung di penawaran')
})

test('infra: Cisco ikut dihitung setelah tarifnya diisi', () => {
  const config = { ...CALCULATOR_CONFIG.infra, cisco: { label: 'Cisco', price: [2_000_000, 3_000_000], days: [1, 2] } }
  const result = calculateInfra({ ...CALCULATOR_CONFIG.infra.defaults, ...emptyInfra, addCisco: true }, config)
  assert.deepEqual([...price(result), ...days(result)], [2_000_000, 3_000_000, 1, 2])
})

test('harga promo paket tidak lebih mahal dari kalkulator', () => {
  const packagePrice = (id) => Object.values(PACKAGES).flat().map((item) => ({ ...item, price: item.promoPrice ?? item.price })).find((item) => item.id === id).price
  const notAbove = (value, r) => assert.ok(value <= r.maxPrice, `${value} di atas ${formatEstimate(r)}`)
  notAbove(packagePrice('web-starter'), web())
  notAbove(packagePrice('web-growth'), web({ webType: 'ecommerce', features: { payment: true, seo: true, auth: false } }))
  notAbove(packagePrice('web-custom'), web({ webType: 'webapp', features: { payment: false, seo: false, auth: true } }))
  notAbove(packagePrice('infra-wifi'), infra({ ...emptyInfra, mikrotikTier: 'basic' }))
  notAbove(packagePrice('infra-cctv'), infra({ cableMeters: 0 }))
  notAbove(packagePrice('infra-business'), infra({ cctvPoints: 8, mikrotikTier: 'basic' }))
})

test('format rupiah, rentang, dan durasi', () => {
  assert.equal(formatRupiah(2_000_000), 'Rp 2.000.000')
  assert.equal(formatRange(2_000_000, 3_000_000), 'Rp 2.000.000 - Rp 3.000.000')
  assert.equal(formatDuration({ minDays: 1, maxDays: 1 }), '1 hari kerja')
  assert.equal(formatDuration({ minDays: 5, maxDays: 7 }), '5–7 hari kerja')
})
