import { Tag } from 'lucide-react'
import { PROMO } from '../../data/catalog.js'
import { formatRupiah } from '../../lib/calculator.js'
import { formatPromoEnd, getMaxSaving } from '../../lib/promo.js'

export default function PromoBar() {
  const saving = getMaxSaving()
  if (saving <= 0) return null
  return (
    <a href="#harga" className="block bg-blue-600 text-white transition-colors hover:bg-blue-700">
      <span className="container-page flex items-center justify-center gap-2 py-2.5 text-sm leading-snug">
        <Tag className="size-4 shrink-0" aria-hidden="true" />
        <span>
          <strong>{PROMO.name}:</strong> hemat sampai {formatRupiah(saving)}, berlaku s.d. {formatPromoEnd()}.{' '}
          <span className="whitespace-nowrap font-semibold underline underline-offset-2">Lihat paket</span>
        </span>
      </span>
    </a>
  )
}
