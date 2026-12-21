import { MessageCircle } from 'lucide-react'
import { useWhatsApp } from '../WhatsAppProvider.jsx'
import { buildGeneralMessage } from '../../lib/whatsapp.js'

export default function FloatingWhatsApp() {
  const send = useWhatsApp()
  return (
    <button
      type="button"
      onClick={() => send(buildGeneralMessage(), 'floating')}
      aria-label="Chat WhatsApp"
      className="fixed bottom-4 right-4 z-40 grid size-14 place-items-center rounded-full bg-emerald-500 text-slate-950 shadow-lg shadow-shade/50 transition-colors hover:bg-emerald-400 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </button>
  )
}
