import { contact } from '../data'

const items = [
  { href: contact.phoneHref, icon: 'ri-phone-line', label: 'Chiama', external: false },
  { href: contact.whatsapp, icon: 'ri-whatsapp-line', label: 'WhatsApp', external: true },
  { href: contact.maps, icon: 'ri-direction-line', label: 'Indicazioni', external: true },
]

/* Place action bar: the three things a phone visitor comes for, always in reach. */
export default function MobileBar() {
  return (
    <nav
      aria-label="Azioni rapide"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-paper/10 bg-ink pb-[env(safe-area-inset-bottom)] text-paper md:hidden"
    >
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          {...(it.external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className="flex min-h-13 items-center justify-center gap-2 text-sm font-medium transition-colors active:bg-paper/10"
        >
          <i className={`${it.icon} text-base`} aria-hidden />
          {it.label}
        </a>
      ))}
    </nav>
  )
}
