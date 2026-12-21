import test from 'node:test'
import assert from 'node:assert/strict'
import { getPackagePrice, isPromoActive } from './promo.js'

const promo = { enabled: true, endsAt: '2027-01-31' }
const item = { price: 2_500_000, promoPrice: 1_900_000 }
const lastMinute = new Date('2027-01-31T23:59:00+07:00')
const nextDay = new Date('2027-02-01T00:00:00+07:00')

test('promo berlaku sampai akhir hari terakhir, lalu harga kembali normal', () => {
  assert.deepEqual(getPackagePrice(item, lastMinute, promo), { price: 1_900_000, normalPrice: 2_500_000, saving: 600_000 })
  assert.deepEqual(getPackagePrice(item, nextDay, promo), { price: 2_500_000, normalPrice: 2_500_000, saving: 0 })
})

test('promo bisa dimatikan, dan paket tanpa promoPrice tetap harga normal', () => {
  assert.equal(isPromoActive(lastMinute, { ...promo, enabled: false }), false)
  assert.equal(getPackagePrice({ price: 3_800_000 }, lastMinute, promo).saving, 0)
})
