import test from 'node:test'
import assert from 'node:assert/strict'
import { checkout, createInitialState, getReport, getTotals, setQuantity } from './pos.js'

test('total: diskon dulu, lalu pajak', () => {
  assert.deepEqual(getTotals({ espresso: 2, cappuccino: 1 }, 0.1), { subtotal: 55_000, discount: 5_500, tax: 4_950, total: 54_450 })
})

test('jumlah tidak melebihi stok, dan nol menghapus item', () => {
  assert.deepEqual(setQuantity({}, { pisang: 3 }, 'pisang', 9), { pisang: 3 })
  assert.deepEqual(setQuantity({ pisang: 1 }, { pisang: 3 }, 'pisang', 0), {})
})

test('bayar tunai: kembalian benar, stok berkurang, state lama tidak berubah', () => {
  const before = createInitialState()
  const { state, sale } = checkout(before, { cart: { espresso: 2 }, method: 'cash', paid: 50_000 })
  assert.equal(sale.total, 33_000)
  assert.equal(sale.change, 17_000)
  assert.equal(state.stock.espresso, before.stock.espresso - 2)
  assert.equal(state.sales.length, 5)
  assert.equal(before.sales.length, 4)
})

test('menolak keranjang kosong, uang kurang, dan stok kurang', () => {
  const state = createInitialState()
  assert.throws(() => checkout(state, { cart: {}, method: 'qris' }), /kosong/)
  assert.throws(() => checkout(state, { cart: { espresso: 1 }, method: 'cash', paid: 1_000 }), /kurang/)
  assert.throws(() => checkout(state, { cart: { espresso: 1 }, method: 'cash', paid: NaN }), /kurang/)
  assert.throws(() => checkout(state, { cart: { pisang: 99 }, method: 'qris' }), /Stok/)
})

test('laporan: omzet sama dengan jumlah transaksi per metode', () => {
  const { sales } = createInitialState()
  const report = getReport(sales)
  assert.equal(report.count, 4)
  assert.equal(report.revenue, report.methods.cash + report.methods.qris)
  assert.deepEqual(report.top[0], { id: 'kopi-susu', qty: 5, name: 'Kopi Susu Gula Aren' })
  assert.equal(getReport([]).average, 0)
})
