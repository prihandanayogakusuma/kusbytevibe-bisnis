import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { CATEGORY_LABELS, COMPANY_INFO, PACKAGES, PROMO, WHATSAPP_NUMBER } from './src/data/catalog.js'
import { getPackagePrice } from './src/lib/promo.js'

const lowestPrice = Math.min(...Object.values(PACKAGES).flat().map((item) => getPackagePrice(item).price))

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: COMPANY_INFO.name,
  description: COMPANY_INFO.description,
  url: COMPANY_INFO.siteUrl,
  image: `${COMPANY_INFO.siteUrl}/og-image.png`,
  logo: `${COMPANY_INFO.siteUrl}/logo.png`,
  telephone: `+${WHATSAPP_NUMBER}`,
  email: COMPANY_INFO.email,
  areaServed: ['Indonesia', COMPANY_INFO.siteArea],
  address: { '@type': 'PostalAddress', addressRegion: COMPANY_INFO.region, addressCountry: 'ID' },
  priceRange: `Mulai Rp ${lowestPrice.toLocaleString('id-ID')}`,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: COMPANY_INFO.hoursSchema.days,
    opens: COMPANY_INFO.hoursSchema.opens,
    closes: COMPANY_INFO.hoursSchema.closes,
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Paket layanan',
    itemListElement: Object.entries(PACKAGES).flatMap(([category, items]) =>
      items.map((item) => ({
        '@type': 'Offer',
        price: getPackagePrice(item).price,
        ...(getPackagePrice(item).saving > 0 && { priceValidUntil: PROMO.endsAt }),
        priceCurrency: 'IDR',
        itemOffered: { '@type': 'Service', name: item.name, category: CATEGORY_LABELS[category] },
      })),
    ),
  },
}

// Mengisi index.html dari catalog.js supaya kontak dan domain cukup diubah di satu tempat.
const seoFromCatalog = {
  name: 'seo-from-catalog',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html
        .replaceAll('%SITE_URL%', COMPANY_INFO.siteUrl)
        .replace('"%JSON_LD%"', () => JSON.stringify(jsonLd).replace(/</g, '\\u003c')),
  },
}

export default defineConfig({
  plugins: [react(), seoFromCatalog],
  build: { rolldownOptions: { input: ['index.html', 'demo/kasir/index.html'] } },
})
