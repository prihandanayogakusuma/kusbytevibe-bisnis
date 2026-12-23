import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import ServicePage, { getPageFaq } from './pages/ServicePage.jsx'
import { LANDING_PAGES } from './data/landing.js'
import { landingJsonLd, landingUrl } from './lib/seo.js'

// Dipakai saat build (scripts/prerender.js) untuk membuat HTML statis yang bisa dibaca Google.
const renderPage = (element) => renderToString(<StrictMode>{element}</StrictMode>)

export const render = () => renderPage(<App />)

export const landingPages = LANDING_PAGES.map((page) => ({
  slug: page.slug,
  title: page.title,
  description: page.description,
  url: landingUrl(page),
  jsonLd: landingJsonLd(page, getPageFaq(page)),
  render: () => renderPage(<ServicePage page={page} />),
}))
