import { Link } from 'react-router'
import { contact } from '../data'

export default function Footer() {
  return (
    <footer data-dark className="bg-ink pt-20 pb-32 text-paper md:pb-10">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src="/img/logo-white.png" alt="Illusione Ottica" width={650} height={247} className="h-auto w-56" />
            <p className="mt-8 max-w-[34ch] text-paper/65">
              Ottica ad Avellino: occhiali da vista e da sole, lenti a contatto, laboratorio e check-up visivo gratuito.
            </p>
          </div>
          <nav aria-label="Pagine" className="md:col-span-2 md:col-start-7">
            <p className="label text-paper/65">Pagine</p>
            <ul className="mt-3">
              <li><Link to="/" className="flex min-h-11 items-center"><span className="link-draw">Home</span></Link></li>
              <li><Link to="/servizi" className="flex min-h-11 items-center"><span className="link-draw">Servizi</span></Link></li>
              <li><Link to="/contatti" className="flex min-h-11 items-center"><span className="link-draw">Contatti</span></Link></li>
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="label text-paper/65">Negozio</p>
            <address className="mt-5 space-y-2 not-italic">
              <p>{contact.street}<br />{contact.city}</p>
              <p><a href={contact.phoneHref} className="flex min-h-11 items-center"><span className="link-draw">{contact.phoneDisplay}</span></a></p>
            </address>
          </div>
          <div className="md:col-span-2">
            <p className="label text-paper/65">Social</p>
            <ul className="mt-3">
              <li>
                <a href={contact.instagram} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 hover:text-white">
                  <i className="ri-instagram-line" aria-hidden /> Instagram
                </a>
              </li>
              <li>
                <a href={contact.facebook} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 hover:text-white">
                  <i className="ri-facebook-circle-line" aria-hidden /> Facebook
                </a>
              </li>
              <li>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 hover:text-white">
                  <i className="ri-whatsapp-line" aria-hidden /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-paper/15 pt-6 text-sm text-paper/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Illusione Ottica · Avellino</p>
          <p>
            Developed and Designed by{' '}
            <a
              href="https://gianluh.dev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-bold text-paper underline underline-offset-4"
            >
              Gianluca De Maio
              <i className="ri-external-link-line" aria-hidden />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
