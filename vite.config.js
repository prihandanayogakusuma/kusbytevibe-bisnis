import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { CATEGORY_LABELS, COMPANY_INFO, PACKAGES, PROMO, SERVICES, WHATSAPP_NUMBER } from './src/data/catalog.js'
import { FAQ } from './src/data/faq.js'
import { LANDING_PAGES } from './src/data/landing.js'
import { getPackagePrice } from './src/lib/promo.js'

const lowestPrice = Math.min(...Object.values(PACKAGES).flat().map((item) => getPackagePrice(item).price))

const business = {
  '@type': 'ProfessionalService',
  '@id': `${COMPANY_INFO.siteUrl}/#bisnis`,
  name: COMPANY_INFO.name,
  description: COMPANY_INFO.description,
  url: COMPANY_INFO.siteUrl,
  image: `${COMPANY_INFO.siteUrl}/og-image.png`,
  logo: `${COMPANY_INFO.siteUrl}/logo.png`,
  telephone: `+${WHATSAPP_NUMBER}`,
  email: COMPANY_INFO.email,
  areaServed: [{ '@type': 'Country', name: 'Indonesia' }, ...COMPANY_INFO.cities.map((name) => ({ '@type': 'City', name }))],
  knowsAbout: Object.values(SERVICES).flat().map((service) => service.title),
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    business,
    { '@type': 'WebSite', name: COMPANY_INFO.name, url: `${COMPANY_INFO.siteUrl}/`, inLanguage: 'id-ID', publisher: { '@id': business['@id'] } },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
    },
  ],
}

// Halaman yang boleh muncul di Google. Demo kasir sengaja tidak dimasukkan (noindex).
const today = new Date().toISOString().slice(0, 10)
const sitemapUrls = [`${COMPANY_INFO.siteUrl}/`, ...LANDING_PAGES.map((page) => `${COMPANY_INFO.siteUrl}/${page.slug}`)]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url><loc>${url}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${COMPANY_INFO.siteUrl}/sitemap.xml\n`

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
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
  },
}

export default defineConfig({
  plugins: [react(), seoFromCatalog],
  build: { rolldownOptions: { input: ['index.html', 'landing.html', 'demo/kasir/index.html'] } },
})
