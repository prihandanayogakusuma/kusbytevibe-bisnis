import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import ServicePage from './pages/ServicePage.jsx'
import { LANDING_PAGES, findLandingPage } from './data/landing.js'
import './index.css'

// Hasil build menandai halamannya lewat data-page. Di mode dev: /landing.html?page=jasa-pembuatan-website
const root = document.getElementById('root')
const slug = root.dataset.page ?? new URLSearchParams(location.search).get('page')
const app = (
  <StrictMode>
    <ServicePage page={findLandingPage(slug) ?? LANDING_PAGES[0]} />
  </StrictMode>
)

if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
