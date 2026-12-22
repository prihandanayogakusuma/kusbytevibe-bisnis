import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Hasil build sudah berisi HTML jadi (prerender), cukup dihidupkan. Mode dev masih kosong.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
