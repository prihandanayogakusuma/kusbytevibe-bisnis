import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { useWhatsApp } from '../WhatsAppProvider.jsx'
import { COMPANY_INFO } from '../../data/catalog.js'
import { LANDING_PAGES } from '../../data/landing.js'
import { buildGeneralMessage } from '../../lib/whatsapp.js'

export default function Footer() {
  const send = useWhatsApp()
  const row = 'flex items-start gap-3 py-1.5'
  const icon = 'mt-0.5 size-5 shrink-0 text-accent'

  return (
    <footer className="border-t border-line pb-28 pt-12 text-sm sm:pb-12">
      <div className="container-page grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm leading-relaxed text-muted">{COMPANY_INFO.description}</p>
        </div>
        <nav aria-labelledby="footer-layanan">
          <h2 id="footer-layanan" className="mb-2 text-base font-bold">
            Layanan
          </h2>
          <ul>
            {LANDING_PAGES.map((page) => (
              <li key={page.slug}>
                <a href={`/${page.slug}`} className="block py-1.5 hover:text-accent">
                  {page.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-2 text-base font-bold">Kontak</h2>
          <button type="button" onClick={() => send(buildGeneralMessage(), 'footer')} className={`${row} text-left hover:text-accent`}>
            <MessageCircle className={icon} aria-hidden="true" />
            {COMPANY_INFO.phoneDisplay}
          </button>
          <a href={`mailto:${COMPANY_INFO.email}`} className={`${row} break-all hover:text-accent`}>
            <Mail className={icon} aria-hidden="true" />
            {COMPANY_INFO.email}
          </a>
        </div>
        <div>
          <h2 className="mb-2 text-base font-bold">Area dan jam layanan</h2>
          <p className={row}>
            <MapPin className={icon} aria-hidden="true" />
            <span>
              Website dan aplikasi: {COMPANY_INFO.webArea}
              <br />
              Jaringan dan CCTV: {COMPANY_INFO.siteArea}
              <br />
              <span className="text-muted">Melayani {COMPANY_INFO.cities.join(', ')}</span>
            </span>
          </p>
          <p className={row}>
            <Clock className={icon} aria-hidden="true" />
            {COMPANY_INFO.hours}
          </p>
        </div>
      </div>
      <div className="container-page mt-10">
        <div className="border-t border-line pt-6 leading-relaxed text-muted sm:pr-20">
          <p>
            Harga di kalkulator dan paket adalah estimasi awal, bukan penawaran final. Harga pasti tercantum di BoQ setelah konsultasi atau
            survei lokasi.
          </p>
          <p className="mt-3">
            © {new Date().getFullYear()} {COMPANY_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
