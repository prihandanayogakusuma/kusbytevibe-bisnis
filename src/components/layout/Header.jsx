import { useEffect, useState } from 'react'
import { Menu, MessageCircle, X } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import Logo from '../ui/Logo.jsx'
import { useWhatsApp } from '../WhatsAppProvider.jsx'
import { buildGeneralMessage } from '../../lib/whatsapp.js'

const LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#kalkulator', label: 'Kalkulator' },
  { href: '#harga', label: 'Paket' },
  { href: '#portofolio', label: 'Solusi' },
  { href: '#karya', label: 'Hasil Karya' },
  { href: '#faq', label: 'FAQ' },
]

/** `home` false di halaman layanan: tautan bagian diarahkan ke halaman utama. */
export default function Header({ home = true }) {
  const prefix = home ? '' : '/'
  const [open, setOpen] = useState(false)
  const send = useWhatsApp()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const consult = () => {
    setOpen(false)
    send(buildGeneralMessage(), 'header')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <a href={home ? '#beranda' : '/'} aria-label={home ? undefined : 'Kembali ke halaman utama'}>
          <Logo />
        </a>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={prefix + link.href} className="rounded-lg px-3 py-2 text-sm font-medium text-body hover:text-accent">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 lg:gap-3">
          <ThemeToggle />
          <button type="button" onClick={consult} className="btn-primary hidden min-h-11 py-2 text-sm lg:inline-flex">
            <MessageCircle className="size-4" aria-hidden="true" />
            Konsultasi Gratis
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className="-mr-2 grid size-11 place-items-center rounded-lg text-heading lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="menu-mobile" className="absolute inset-x-0 top-full border-b border-line bg-canvas shadow-2xl shadow-shade/60 lg:hidden">
          <nav aria-label="Navigasi mobile" className="container-page flex flex-col py-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={prefix + link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-3.5 text-lg font-semibold text-heading"
              >
                {link.label}
              </a>
            ))}
            <button type="button" onClick={consult} className="btn-primary mt-5">
              <MessageCircle className="size-5" aria-hidden="true" />
              Konsultasi Gratis
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
