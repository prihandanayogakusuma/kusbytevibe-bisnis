import { COMPANY_INFO, WHATSAPP_NUMBER } from '../data/catalog.js'

const { siteUrl } = COMPANY_INFO

export const landingUrl = (page) => `${siteUrl}/${page.slug}`

/** Data terstruktur halaman layanan: jenis layanan, breadcrumb, dan FAQ. */
export function landingJsonLd(page, faq) {
  const url = landingUrl(page)
  const cities = COMPANY_INFO.cities.map((name) => ({ '@type': 'City', name }))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.name,
        serviceType: page.name,
        description: page.description,
        url,
        areaServed: page.category === 'web' ? [{ '@type': 'Country', name: 'Indonesia' }, ...cities] : cities,
        provider: {
          '@type': 'ProfessionalService',
          '@id': `${siteUrl}/#bisnis`,
          name: COMPANY_INFO.name,
          url: `${siteUrl}/`,
          telephone: `+${WHATSAPP_NUMBER}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: page.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
      },
    ],
  }
}
