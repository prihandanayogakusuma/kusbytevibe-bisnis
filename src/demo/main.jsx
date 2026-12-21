import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PosDemo from './PosDemo.jsx'
import '../index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PosDemo />
  </StrictMode>,
)
