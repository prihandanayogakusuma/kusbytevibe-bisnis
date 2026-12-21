import { useState } from 'react'
import { WhatsAppProvider } from './components/WhatsAppProvider.jsx'
import PromoBar from './components/layout/PromoBar.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp.jsx'
import Hero from './components/sections/Hero.jsx'
import TrustStrip from './components/sections/TrustStrip.jsx'
import Simulation from './components/sections/Simulation.jsx'
import Services from './components/sections/Services.jsx'
import EstimatorHub from './components/sections/EstimatorHub.jsx'
import Packages from './components/sections/Packages.jsx'
import Portfolio from './components/sections/Portfolio.jsx'
import Works from './components/sections/Works.jsx'
import Process from './components/sections/Process.jsx'
import Faq from './components/sections/Faq.jsx'
import LeadForm from './components/sections/LeadForm.jsx'
import { PREFERENCES } from './lib/whatsapp.js'

export default function App() {
  // Dipakai bersama: data yang sudah diisi di kalkulator tidak perlu diketik ulang di form.
  const [lead, setLead] = useState({ name: '', location: '', preference: PREFERENCES[0] })
  const updateLead = (patch) => setLead((current) => ({ ...current, ...patch }))
  const [estimatorMode, setEstimatorMode] = useState('web')
  const [requestedService, setRequestedService] = useState('')

  return (
    <WhatsAppProvider>
      <PromoBar />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Simulation />
        <Services onEstimate={setEstimatorMode} onRequest={setRequestedService} />
        <EstimatorHub mode={estimatorMode} onModeChange={setEstimatorMode} lead={lead} onLeadChange={updateLead} />
        <Packages onRequest={setRequestedService} />
        <Portfolio />
        <Works />
        <Process />
        <Faq />
        <LeadForm lead={lead} onLeadChange={updateLead} service={requestedService} onServiceChange={setRequestedService} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </WhatsAppProvider>
  )
}
