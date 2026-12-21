import { useState } from 'react'
import { Check } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Tabs, { tabPanelProps } from '../ui/Tabs.jsx'
import { useWhatsApp } from '../WhatsAppProvider.jsx'
import { PACKAGES, PROMO } from '../../data/catalog.js'
import { formatRupiah } from '../../lib/calculator.js'
import { formatPromoEnd, getPackagePrice } from '../../lib/promo.js'
import { buildPackageMessage } from '../../lib/whatsapp.js'
import { trackEvent } from '../../lib/analytics.js'

const TABS = [
  { id: 'web', label: 'Paket Web & App' },
  { id: 'infra', label: 'Paket Jaringan & CCTV' },
]

export default function Packages({ onRequest }) {
  const [tab, setTab] = useState('web')
  const send = useWhatsApp()

  const choose = (item) => {
    const { price: current, normalPrice, saving } = getPackagePrice(item)
    const promo = saving > 0 ? `, ${PROMO.name.toLowerCase()} dari harga normal ${formatRupiah(normalPrice)}` : ''
    const price = `${item.startingFrom ? 'mulai ' : ''}${formatRupiah(current)}${promo}`
    trackEvent('package_select', { id: item.id, price: current })
    send(buildPackageMessage(item.name, price), `package_${item.id}`)
  }

  return (
    <section id="harga" className="section">
      <div className="container-page">
        <SectionHeading title="Paket siap jalan">Untuk kebutuhan yang paling sering kami temui. Isi paket masih bisa disesuaikan.</SectionHeading>
        <div className="mt-8">
          <Tabs id="harga" label="Kategori paket" items={TABS} value={tab} onChange={setTab} />
        </div>
        <div {...tabPanelProps('harga', tab)} className="mt-8 grid gap-5 lg:grid-cols-3">
          {PACKAGES[tab].map((item) => (
            <article
              key={item.id}
              className={`relative flex flex-col rounded-xl border p-5 sm:p-6 ${
                item.popular ? 'border-accent bg-surface' : 'border-line bg-surface/80 transition-colors hover:border-accent/50'
              }`}
            >
              {item.popular && (
                <p className="absolute -top-3 left-5 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-bold text-white sm:left-6">Paling Diminati</p>
              )}
              <h3 className="text-xl font-bold leading-snug lg:min-h-14">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted lg:min-h-12">{item.audience}</p>
              <PackagePrice item={item} />
              <ul className="mb-6 mt-5 space-y-2.5 border-t border-line pt-5">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 leading-snug">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => choose(item)} className={`mt-auto w-full ${item.popular ? 'btn-primary' : 'btn-secondary'}`}>
                Pilih paket ini
                <span className="sr-only">: {item.name}</span>
              </button>
            </article>
          ))}
        </div>
        {tab === 'infra' && (
          <p className="mt-6 leading-relaxed text-muted">
            Memakai Cisco? Paketnya kami susun mengikuti seri perangkat dan jumlah switch.{' '}
            <a href="#kontak" onClick={() => onRequest('cisco')} className="font-semibold text-accent underline underline-offset-2 hover:text-accent-strong">
              Minta penawaran Cisco
            </a>
          </p>
        )}
      </div>
    </section>
  )
}

function PackagePrice({ item }) {
  const { price, normalPrice, saving } = getPackagePrice(item)
  return (
    <div className="mt-5 flex flex-col justify-end lg:min-h-[6.25rem]">
      {saving > 0 && (
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-muted">
            <span className="sr-only">Harga normal </span>
            <s>{formatRupiah(normalPrice)}</s>
          </span>
          <span className="rounded-md bg-ok/10 px-2 py-1 text-xs font-bold text-ok">Hemat {formatRupiah(saving)}</span>
        </p>
      )}
      <p className="mt-1 text-3xl font-extrabold tracking-tight text-heading">
        {item.startingFrom && <span className="mr-2 text-base font-semibold tracking-normal text-muted">Mulai</span>}
        {formatRupiah(price)}
      </p>
      {saving > 0 && <p className="mt-1 text-sm text-muted">Berlaku s.d. {formatPromoEnd()}</p>}
    </div>
  )
}
