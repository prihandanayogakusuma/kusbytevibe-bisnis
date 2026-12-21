import { createContext, useCallback, useContext, useState } from 'react'
import { ExternalLink, X } from 'lucide-react'
import CopyButton from './ui/CopyButton.jsx'
import { buildWhatsAppUrl, openWhatsApp } from '../lib/whatsapp.js'
import { trackEvent } from '../lib/analytics.js'

const WhatsAppContext = createContext(null)

/** Mengembalikan fungsi send(message, source) yang dipakai semua tombol WhatsApp. */
export const useWhatsApp = () => useContext(WhatsAppContext)

export function WhatsAppProvider({ children }) {
  const [status, setStatus] = useState(null)

  const send = useCallback((message, source) => {
    const opened = openWhatsApp(message)
    trackEvent('wa_lead_submit', { source, opened })
    setStatus({ message, opened })
  }, [])

  return (
    <WhatsAppContext.Provider value={send}>
      {children}
      <div aria-live="polite">
        {status && (
          <div className="fixed inset-x-4 bottom-4 z-50 rounded-xl border border-line-strong bg-surface p-4 shadow-2xl shadow-shade/60 sm:left-6 sm:right-auto sm:w-96">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm leading-relaxed text-body">
                <strong className="block text-base text-heading">
                  {status.opened ? 'WhatsApp dibuka di tab baru' : 'Browser memblokir tab WhatsApp'}
                </strong>
                {status.opened
                  ? 'Tidak muncul? Salin pesannya, lalu kirim manual.'
                  : 'Buka lewat tombol di bawah, atau salin pesannya dan kirim manual.'}
              </p>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => setStatus(null)}
                className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-lg text-muted hover:text-heading"
              >
                <X className="size-5" />
              </button>
            </div>
            {!status.opened && (
              <pre className="mt-3 max-h-40 overflow-auto whitespace-pre-wrap rounded-lg bg-canvas p-3 font-sans text-xs leading-relaxed text-body">
                {status.message}
              </pre>
            )}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <CopyButton key={status.message} text={status.message} label="Salin pesan" className="btn-secondary px-3 text-sm" />
              <a href={buildWhatsAppUrl(status.message)} target="_blank" rel="noopener noreferrer" className="btn-primary px-3 text-sm">
                <ExternalLink className="size-4" aria-hidden="true" />
                Buka WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </WhatsAppContext.Provider>
  )
}
