import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { contact } from '../data'
import { useOverDark } from '../lib/scroll'

const links = [
  { to: '/', label: 'Home' },
  { to: '/servizi', label: 'Servizi' },
  { to: '/contatti', label: 'Contatti' },
]

const ease = [0.23, 1, 0.32, 1] as const

export default function Nav() {
  const overDark = useOverDark()
  const { pathname } = useLocation()
  // the menu belongs to the page it was opened on: navigating closes it
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])

  const light = overDark !== null && !open
  const clear = overDark === 'clear'

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`absolute inset-0 transition-[opacity,background-color] duration-300 ${
          !scrolled || open || clear
            ? 'opacity-0'
            : light
              ? 'bg-ink/70 opacity-100 backdrop-blur-md'
              : 'bg-paper/85 opacity-100 backdrop-blur-md'
        }`}
        aria-hidden
      />
      <nav
        aria-label="Principale"
        className={`wrap relative flex h-18 items-center justify-between transition-colors duration-300 ${
          light ? 'text-paper' : 'text-ink'
        }`}
      >
        <Link to="/" className="flex items-center gap-3" aria-label="Illusione Ottica, home">
          <img
            src={light ? '/img/eye-white.png' : '/img/eye-ink.png'}
            alt=""
            width={254}
            height={136}
            className="h-6 w-auto"
          />
          <span className="text-[1.05rem] font-medium tracking-[-0.01em]">illusione ottica</span>
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end
                className={({ isActive }) =>
                  `link-draw py-1 text-[0.95rem] ${isActive ? 'bg-[length:100%_1px]' : ''}`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={contact.phoneHref}
            className={`btn hidden min-h-11 px-5 text-sm md:inline-flex ${
              light ? 'bg-paper text-ink hover:bg-white' : 'bg-ink text-paper hover:bg-black'
            }`}
          >
            <i className="ri-phone-line" aria-hidden /> Prenota il check-up
          </a>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Chiudi il menu' : 'Apri il menu'}
            className="relative grid size-11 place-items-center md:hidden"
          >
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-300 ease-[var(--ease-out-strong)] ${
                open ? 'rotate-45' : '-translate-y-1'
              }`}
            />
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-300 ease-[var(--ease-out-strong)] ${
                open ? '-rotate-45' : 'translate-y-1'
              }`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 -z-10 flex flex-col bg-paper pt-24 md:hidden"
            initial={{ clipPath: 'circle(0% at 92% 36px)' }}
            animate={{ clipPath: 'circle(150% at 92% 36px)', transition: { duration: 0.55, ease } }}
            exit={{ clipPath: 'circle(0% at 92% 36px)', transition: { duration: 0.35, ease } }}
          >
            <ul className="wrap flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ opacity: 0, transform: 'translateY(24px)' }}
                  animate={{
                    opacity: 1,
                    transform: 'translateY(0px)',
                    transition: { delay: 0.12 + i * 0.06, duration: 0.5, ease },
                  }}
                >
                  <NavLink to={l.to} end onClick={() => setOpenOn(null)} className="display block py-2 text-6xl">
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="wrap mt-auto pb-10 text-muted">
              <p>{contact.street}, Avellino</p>
              <a href={contact.phoneHref} className="mt-1 block text-ink">
                {contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
