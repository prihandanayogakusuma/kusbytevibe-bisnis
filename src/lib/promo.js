import { PACKAGES, PROMO } from '../data/catalog.js'

/** Promo berlaku sampai akhir hari `endsAt` waktu Jakarta. */
export const isPromoActive = (now = new Date(), promo = PROMO) =>
  promo.enabled && now <= new Date(`${promo.endsAt}T23:59:59+07:00`)

export const formatPromoEnd = (promo = PROMO) =>
  new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'Asia/Jakarta' }).format(new Date(`${promo.endsAt}T12:00:00+07:00`))

/** Harga yang berlaku saat ini. `saving` bernilai 0 bila paket tidak sedang promo. */
export function getPackagePrice(item, now = new Date(), promo = PROMO) {
  const discounted = item.promoPrice < item.price && isPromoActive(now, promo)
  const price = discounted ? item.promoPrice : item.price
  return { price, normalPrice: item.price, saving: item.price - price }
}

export const getMaxSaving = (now = new Date()) =>
  Math.max(...Object.values(PACKAGES).flat().map((item) => getPackagePrice(item, now).saving))
