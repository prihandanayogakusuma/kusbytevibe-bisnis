import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ChartColumn, Minus, Plus, RotateCcw, Search, ShoppingBasket, Trash2 } from 'lucide-react'
import { LogoMark } from '../components/ui/Logo.jsx'
import ThemeToggle from '../components/ui/ThemeToggle.jsx'
import { formatRupiah } from '../lib/calculator.js'
import {
  CATEGORIES,
  DISCOUNTS,
  LOW_STOCK,
  MENU,
  METHODS,
  checkout,
  createInitialState,
  getItem,
  getReport,
  getTotals,
  loadState,
  saveState,
  setQuantity,
} from './pos.js'

const formatTime = (iso) =>
  new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }).format(new Date(iso))
const formatNumber = (number) => `#${String(number).padStart(3, '0')}`
const pill = (active) =>
  `min-h-11 rounded-lg border px-3 text-sm font-semibold transition-colors ${
    active ? 'border-accent bg-accent/15 text-accent-strong' : 'border-line-strong text-body hover:border-accent/50 hover:text-heading'
  }`

const VIEWS = [
  { id: 'cashier', label: 'Kasir', icon: ShoppingBasket },
  { id: 'report', label: 'Laporan', icon: ChartColumn },
]

export default function PosDemo() {
  const [state, setState] = useState(() => loadState())
  const [view, setView] = useState('cashier')
  const [cart, setCart] = useState({})
  const [receipt, setReceipt] = useState(null)

  useEffect(() => saveState(state), [state])

  const reset = () => {
    setState(createInitialState())
    setCart({})
  }
  const pay = (payment) => {
    const result = checkout(state, { cart, ...payment })
    setState(result.state)
    setCart({})
    setReceipt(result.sale)
  }

  return (
    <div className="min-h-screen bg-canvas">
      <header>
        <p className="bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white">
          Ini demo dengan data contoh. Tidak ada pembayaran sungguhan, dan data hanya tersimpan di perangkat Anda.
        </p>
        <div className="border-b border-line">
          <div className="container-page flex items-center justify-between gap-3 py-3">
            <div className="flex items-center gap-3">
              <LogoMark className="size-9 shrink-0" />
              <h1 className="text-lg font-bold leading-tight">Kasir Kafe Contoh</h1>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <ThemeToggle />
              <a href="/#karya" className="flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-body hover:text-accent">
                <ArrowLeft className="size-4" aria-hidden="true" />
                Website
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="container-page py-6 pb-28 lg:pb-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Tampilan" className="flex gap-2">
            {VIEWS.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)} className={`${pill(view === id)} flex items-center gap-2`}>
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <button type="button" onClick={reset} className="flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-accent">
            <RotateCcw className="size-4" aria-hidden="true" />
            Ulangi demo
          </button>
        </div>
        {view === 'cashier' ? (
          <Cashier
            stock={state.stock}
            cart={cart}
            onQuantity={(id, quantity) => setCart(setQuantity(cart, state.stock, id, quantity))}
            onClear={() => setCart({})}
            onPay={pay}
          />
        ) : (
          <Report state={state} onOpen={setReceipt} />
        )}
      </main>
      {receipt && <Receipt sale={receipt} onClose={() => setReceipt(null)} />}
    </div>
  )
}

function Cashier({ stock, cart, onQuantity, onClear, onPay }) {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const items = MENU.filter(
    (item) => (category === 'all' || item.category === category) && item.name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0)

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <section aria-label="Menu">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Cari menu"
            placeholder="Cari menu"
            className="field pl-10"
          />
        </div>
        <div role="group" aria-label="Kategori menu" className="mt-3 flex flex-wrap gap-2">
          {CATEGORIES.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)} className={pill(category === id)}>
              {label}
            </button>
          ))}
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map(({ id, name, price }) => {
            const left = stock[id] - (cart[id] ?? 0)
            return (
              <li key={id}>
                <button
                  type="button"
                  disabled={left <= 0}
                  onClick={() => onQuantity(id, (cart[id] ?? 0) + 1)}
                  className={`flex h-full min-h-28 w-full flex-col rounded-xl border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    cart[id] ? 'border-accent bg-accent/10' : 'border-line-strong bg-surface enabled:hover:border-accent'
                  }`}
                >
                  <span className="font-semibold leading-snug text-heading">{name}</span>
                  <span className="mt-1 text-sm text-body">{formatRupiah(price)}</span>
                  <span className={`mt-auto pt-2 text-xs font-medium ${left <= LOW_STOCK ? 'text-warn' : 'text-muted'}`}>
                    {left <= 0 ? 'Stok habis' : `Stok ${left}`}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        {!items.length && <p className="mt-6 text-muted">Menu tidak ditemukan. Coba kata lain atau pilih kategori Semua.</p>}
      </section>

      <Cart stock={stock} cart={cart} onQuantity={onQuantity} onClear={onClear} onPay={onPay} />

      {count > 0 && (
        <a href="#pesanan" className="btn-primary fixed inset-x-4 bottom-4 z-10 shadow-xl shadow-shade/60 lg:hidden">
          Lihat pesanan ({count} item)
        </a>
      )}
    </div>
  )
}

function Cart({ stock, cart, onQuantity, onClear, onPay }) {
  const [discountRate, setDiscountRate] = useState(0)
  const [method, setMethod] = useState('cash')
  const [cash, setCash] = useState('')
  const entries = Object.entries(cart)
  const totals = getTotals(cart, discountRate)
  const paid = Number(cash)
  const short = method === 'cash' && paid < totals.total

  const submit = (event) => {
    event.preventDefault()
    if (!entries.length || short) return
    onPay({ discountRate, method, paid })
    setCash('')
    setDiscountRate(0)
  }

  return (
    <form id="pesanan" onSubmit={submit} className="scroll-mt-4 rounded-2xl border border-line-strong bg-surface p-4 sm:p-5 lg:sticky lg:top-4">
      <div className="flex min-h-11 items-center justify-between">
        <h2 className="text-lg font-bold">Pesanan</h2>
        {entries.length > 0 && (
          <button type="button" onClick={onClear} className="flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-danger">
            <Trash2 className="size-4" aria-hidden="true" />
            Kosongkan
          </button>
        )}
      </div>
      {!entries.length ? (
        <p className="py-6 text-muted">Pilih menu untuk memulai pesanan.</p>
      ) : (
        <>
          <ul className="mt-2 divide-y divide-line">
            {entries.map(([id, qty]) => {
              const { name, price } = getItem(id)
              return (
                <li key={id} className="flex items-center justify-between gap-3 py-2">
                  <div className="text-sm">
                    <p className="font-semibold text-heading">{name}</p>
                    <p className="text-muted">{formatRupiah(price * qty)}</p>
                  </div>
                  <div className="flex shrink-0 items-center">
                    <StepButton label={`Kurangi ${name}`} icon={Minus} onClick={() => onQuantity(id, qty - 1)} />
                    <span className="w-7 text-center font-semibold tabular-nums text-heading">{qty}</span>
                    <StepButton label={`Tambah ${name}`} icon={Plus} disabled={qty >= stock[id]} onClick={() => onQuantity(id, qty + 1)} />
                  </div>
                </li>
              )
            })}
          </ul>

          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-semibold text-heading">Diskon</legend>
            <div className="grid grid-cols-3 gap-2">
              {DISCOUNTS.map((rate) => (
                <button key={rate} type="button" aria-pressed={discountRate === rate} onClick={() => setDiscountRate(rate)} className={pill(discountRate === rate)}>
                  {rate ? `${rate * 100}%` : 'Tidak'}
                </button>
              ))}
            </div>
          </fieldset>

          <TotalRows {...totals} />

          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-semibold text-heading">Pembayaran</legend>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(METHODS).map(([id, label]) => (
                <button key={id} type="button" aria-pressed={method === id} onClick={() => setMethod(id)} className={pill(method === id)}>
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          {method === 'cash' ? (
            <div className="mt-4">
              <label htmlFor="cash" className="mb-2 block text-sm font-semibold text-heading">
                Uang diterima
              </label>
              <input
                id="cash"
                inputMode="numeric"
                autoComplete="off"
                value={cash && paid.toLocaleString('id-ID')}
                onChange={(event) => setCash(event.target.value.replace(/\D/g, '').slice(0, 9))}
                placeholder="0"
                className="field"
              />
              <div className="mt-2 grid grid-cols-3 gap-2">
                <button type="button" onClick={() => setCash(String(totals.total))} className={pill(false)}>
                  Uang pas
                </button>
                {[50_000, 100_000].map((amount) => (
                  <button key={amount} type="button" onClick={() => setCash(String(amount))} className={pill(false)}>
                    {amount.toLocaleString('id-ID')}
                  </button>
                ))}
              </div>
              <p aria-live="polite" className={`mt-3 min-h-6 text-sm font-semibold ${short ? 'text-warn' : 'text-ok'}`}>
                {cash && (short ? `Kurang ${formatRupiah(totals.total - paid)}` : `Kembalian ${formatRupiah(paid - totals.total)}`)}
              </p>
            </div>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-muted">Di aplikasi asli, kode QRIS tampil di sini dan status lunas masuk otomatis.</p>
          )}

          <button type="submit" disabled={short} className="btn-primary mt-4 w-full">
            Bayar {formatRupiah(totals.total)}
          </button>
        </>
      )}
    </form>
  )
}

function StepButton({ label, icon: Icon, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-11 place-items-center rounded-lg text-body hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
      {...props}
    >
      <Icon className="size-4" aria-hidden="true" />
    </button>
  )
}

function TotalRows({ subtotal, discount, tax, total }) {
  return (
    <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm tabular-nums">
      <Row label="Subtotal" value={formatRupiah(subtotal)} />
      {discount > 0 && <Row label="Diskon" value={`-${formatRupiah(discount)}`} />}
      <Row label="Pajak 10%" value={formatRupiah(tax)} />
      <Row label="Total" value={formatRupiah(total)} strong />
    </dl>
  )
}

function Row({ label, value, strong }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? 'text-lg font-bold text-heading' : ''}`}>
      <dt>{label}</dt>
      <dd className="shrink-0">{value}</dd>
    </div>
  )
}

function Receipt({ sale, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="receipt-title"
      onCancel={onClose}
      className="w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-line bg-canvas p-6 text-body shadow-2xl backdrop:bg-slate-950/70"
    >
      <h2 id="receipt-title" className="text-xl font-bold">
        Struk {formatNumber(sale.number)}
      </h2>
      <p className="mt-1 text-sm text-muted">
        Kafe Contoh · {formatTime(sale.time)} WIB · {METHODS[sale.method]}
      </p>
      <dl className="mt-4 space-y-1.5 text-sm tabular-nums">
        {Object.entries(sale.items).map(([id, qty]) => (
          <Row key={id} label={`${qty} × ${getItem(id).name}`} value={formatRupiah(getItem(id).price * qty)} />
        ))}
      </dl>
      <TotalRows {...sale} />
      {sale.method === 'cash' && (
        <dl className="mt-3 space-y-1.5 text-sm tabular-nums">
          <Row label="Tunai" value={formatRupiah(sale.paid)} />
          <Row label="Kembalian" value={formatRupiah(sale.change)} />
        </dl>
      )}
      <button type="button" onClick={onClose} className="btn-primary mt-6 w-full">
        Tutup struk
      </button>
    </dialog>
  )
}

function Report({ state: { sales, stock }, onOpen }) {
  const { revenue, count, average, methods, top } = getReport(sales)
  const lowStock = MENU.filter(({ id }) => stock[id] <= LOW_STOCK)
  const panel = 'rounded-2xl border border-line-strong bg-surface p-5'
  const summary = [
    ['Omzet, termasuk pajak', formatRupiah(revenue)],
    ['Jumlah transaksi', count],
    ['Rata-rata per transaksi', formatRupiah(average)],
  ]
  return (
    <div className="grid gap-5">
      <h2 className="text-2xl font-extrabold">Laporan hari ini</h2>
      <dl className="grid gap-px overflow-hidden rounded-2xl border border-line-strong bg-line sm:grid-cols-3">
        {summary.map(([label, value]) => (
          <div key={label} className="bg-surface p-5">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 text-2xl font-bold tabular-nums text-heading">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section className={panel}>
          <h3 className="font-bold">Menu terlaris</h3>
          <ol className="mt-4 space-y-3 text-sm">
            {top.map(({ id, name, qty }) => (
              <li key={id}>
                <div className="flex justify-between gap-4">
                  <span>{name}</span>
                  <span className="shrink-0 font-semibold tabular-nums text-heading">{qty} terjual</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-line" aria-hidden="true">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${(qty / top[0].qty) * 100}%` }} />
                </div>
              </li>
            ))}
          </ol>
        </section>
        <div className="grid gap-5">
          <section className={panel}>
            <h3 className="font-bold">Metode pembayaran</h3>
            <dl className="mt-3 space-y-1.5 text-sm tabular-nums">
              {Object.entries(METHODS).map(([id, label]) => (
                <Row key={id} label={label} value={formatRupiah(methods[id])} />
              ))}
            </dl>
          </section>
          <section className={panel}>
            <h3 className="font-bold">Stok menipis</h3>
            {lowStock.length ? (
              <dl className="mt-3 space-y-1.5 text-sm tabular-nums">
                {lowStock.map(({ id, name }) => (
                  <Row key={id} label={name} value={stock[id] ? `Sisa ${stock[id]}` : 'Habis'} />
                ))}
              </dl>
            ) : (
              <p className="mt-3 text-sm text-muted">Semua stok aman.</p>
            )}
          </section>
        </div>
      </div>
      <section className={panel}>
        <h3 className="font-bold">Riwayat transaksi</h3>
        <ul className="mt-2 divide-y divide-line text-sm">
          {[...sales].reverse().map((sale) => (
            <li key={sale.number}>
              <button
                type="button"
                onClick={() => onOpen(sale)}
                className="flex min-h-12 w-full items-center justify-between gap-4 py-2 text-left hover:text-accent"
              >
                <span>
                  <span className="font-semibold">{formatNumber(sale.number)}</span> · {formatTime(sale.time)} · {METHODS[sale.method]}
                </span>
                <span className="font-semibold tabular-nums">{formatRupiah(sale.total)}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
