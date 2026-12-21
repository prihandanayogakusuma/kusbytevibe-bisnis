/** Logika demo kasir. Tanpa React supaya mudah diuji. Semua menu dan transaksi awal adalah data contoh. */
export const TAX_RATE = 0.1 // pajak restoran
export const DISCOUNTS = [0, 0.1, 0.2]
export const METHODS = { cash: 'Tunai', qris: 'QRIS' }
export const LOW_STOCK = 5

export const CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'coffee', label: 'Kopi' },
  { id: 'drink', label: 'Non-kopi' },
  { id: 'food', label: 'Makanan' },
]

export const MENU = [
  { id: 'espresso', category: 'coffee', name: 'Espresso', price: 15_000, stock: 40 },
  { id: 'kopi-susu', category: 'coffee', name: 'Kopi Susu Gula Aren', price: 20_000, stock: 40 },
  { id: 'cappuccino', category: 'coffee', name: 'Cappuccino', price: 25_000, stock: 30 },
  { id: 'cold-brew', category: 'coffee', name: 'Cold Brew', price: 24_000, stock: 12 },
  { id: 'matcha', category: 'drink', name: 'Matcha Latte', price: 26_000, stock: 20 },
  { id: 'cokelat', category: 'drink', name: 'Cokelat Panas', price: 23_000, stock: 20 },
  { id: 'teh-lemon', category: 'drink', name: 'Es Teh Lemon', price: 14_000, stock: 35 },
  { id: 'nasi-goreng', category: 'food', name: 'Nasi Goreng Kampung', price: 32_000, stock: 15 },
  { id: 'mie-goreng', category: 'food', name: 'Mie Goreng Telur', price: 28_000, stock: 15 },
  { id: 'croissant', category: 'food', name: 'Croissant Mentega', price: 22_000, stock: 6 },
  { id: 'kentang', category: 'food', name: 'Kentang Goreng', price: 20_000, stock: 18 },
  { id: 'pisang', category: 'food', name: 'Pisang Goreng Keju', price: 18_000, stock: 3 },
]

const byId = Object.fromEntries(MENU.map((item) => [item.id, item]))
export const getItem = (id) => byId[id]

/** `cart` berbentuk { idMenu: jumlah }. */
export function getTotals(cart, discountRate = 0) {
  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => sum + byId[id].price * qty, 0)
  const discount = Math.round(subtotal * discountRate)
  const tax = Math.round((subtotal - discount) * TAX_RATE)
  return { subtotal, discount, tax, total: subtotal - discount + tax }
}

export const dayKey = (now) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(now)

/** Jumlah item di keranjang tidak pernah melebihi stok. Nilai 0 menghapus item. */
export function setQuantity(cart, stock, id, quantity) {
  const next = { ...cart, [id]: Math.min(quantity, stock[id]) }
  if (next[id] <= 0) delete next[id]
  return next
}

/** Mengembalikan state baru dan struknya. Melempar error bila transaksi tidak sah. */
export function checkout(state, { cart, discountRate = 0, method, paid }, now = new Date()) {
  if (!Object.keys(cart).length) throw new Error('Keranjang masih kosong.')
  const totals = getTotals(cart, discountRate)
  const received = method === 'cash' ? paid : totals.total
  if (!(received >= totals.total)) throw new Error('Uang yang diterima masih kurang.')
  const stock = { ...state.stock }
  for (const [id, qty] of Object.entries(cart)) {
    if (stock[id] < qty) throw new Error(`Stok ${byId[id].name} tidak cukup.`)
    stock[id] -= qty
  }
  const sale = {
    number: state.sales.length + 1,
    time: now.toISOString(),
    items: { ...cart },
    method,
    ...totals,
    paid: received,
    change: received - totals.total,
  }
  return { state: { ...state, stock, sales: [...state.sales, sale] }, sale }
}

const SAMPLE_SALES = [
  { minutesAgo: 170, method: 'qris', cart: { 'kopi-susu': 2, croissant: 1 } },
  { minutesAgo: 125, method: 'cash', cart: { cappuccino: 1, 'nasi-goreng': 1 } },
  { minutesAgo: 80, method: 'qris', cart: { 'kopi-susu': 3, kentang: 1, matcha: 1 } },
  { minutesAgo: 35, method: 'cash', cart: { 'teh-lemon': 2, 'mie-goreng': 2 } },
]

export function createInitialState(now = new Date()) {
  let state = { day: dayKey(now), stock: Object.fromEntries(MENU.map(({ id, stock }) => [id, stock])), sales: [] }
  for (const { minutesAgo, method, cart } of SAMPLE_SALES) {
    const time = new Date(now.getTime() - minutesAgo * 60_000)
    state = checkout(state, { cart, method, paid: getTotals(cart).total }, time).state
  }
  return state
}

export function getReport(sales) {
  const quantities = {}
  const methods = { cash: 0, qris: 0 }
  let revenue = 0
  for (const sale of sales) {
    revenue += sale.total
    methods[sale.method] += sale.total
    for (const [id, qty] of Object.entries(sale.items)) quantities[id] = (quantities[id] ?? 0) + qty
  }
  const top = Object.entries(quantities)
    .map(([id, qty]) => ({ id, qty, name: byId[id].name }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5)
  return { revenue, count: sales.length, average: sales.length ? revenue / sales.length : 0, methods, top }
}

const STORAGE_KEY = 'demo-kasir-v1'

/** Data disimpan di perangkat pengunjung saja dan kembali ke contoh awal setiap ganti hari. */
export function loadState(now = new Date()) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved?.day === dayKey(now) && MENU.every(({ id }) => id in saved.stock)) return saved
  } catch {
    // Penyimpanan diblokir atau rusak: mulai dari data contoh.
  }
  return createInitialState(now)
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Demo tetap berjalan tanpa penyimpanan.
  }
}
