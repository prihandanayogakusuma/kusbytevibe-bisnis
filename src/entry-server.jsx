import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Dipakai saat build (scripts/prerender.js) untuk membuat HTML statis yang bisa dibaca Google.
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
