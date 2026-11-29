import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useRef } from 'react'
import { contact, hours } from '../../data'

/* Type moment: the street name converges like light through a lens — letters
   start spread and soft, and meet in focus as the section arrives. */
function Letter({ ch, offset, p }: { ch: string; offset: number; p: MotionValue<number> }) {
  const x = useTransform(p, [0, 1], [offset * 0.9, 0])
  const blur = useTransform(p, [0, 0.85], [10, 0])
  const opacity = useTransform(p, [0, 0.6], [0.2, 1])
  const transform = useMotionTemplate`translateX(${x}em)`
  const filter = useMotionTemplate`blur(${blur}px)`
  return (
    <motion.span className="inline-block" style={{ transform, filter, opacity }}>
      {ch === ' ' ? ' ' : ch}
    </motion.span>
  )
}

function Converge({ text, p }: { text: string; p: MotionValue<number> }) {
  const chars = [...text]
  const mid = (chars.length - 1) / 2
  return (
    <span className="block whitespace-nowrap" aria-label={text}>
      <span aria-hidden>
        {chars.map((c, i) => (
          <Letter key={i} ch={c} offset={i - mid} p={p} />
        ))}
      </span>
    </span>
  )
}

export default function Visit() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 20%'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })

  return (
    <section ref={ref} className="flex flex-col justify-center overflow-hidden py-24 md:min-h-svh md:py-20" aria-labelledby="visita-title">
      <div className="wrap">
        <h2 id="visita-title" className="display text-[clamp(2.2rem,4.4vw,4.25rem)]">
          Vieni a trovarci in negozio.
        </h2>
        <p aria-hidden className="display mt-6 text-center text-[clamp(3rem,9vw,9rem)] leading-[0.86]">
          {reduce ? (
            <>
              <span className="block">Via Piave</span>
              <span className="block text-muted">Avellino</span>
            </>
          ) : (
            <>
              <Converge text="Via Piave" p={p} />
              <span className="text-muted">
                <Converge text="Avellino" p={p} />
              </span>
            </>
          )}
        </p>

        <div className="mt-14 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <dl className="grid gap-8 sm:grid-cols-2 md:order-2 md:col-span-7 md:col-start-6 md:grid-cols-3">
            <div>
              <dt className="label text-muted">Indirizzo</dt>
              <dd className="mt-3 text-lg leading-snug">
                {contact.street}
                <br />
                {contact.city}
              </dd>
            </div>
            <div>
              <dt className="label text-muted">Telefono</dt>
              <dd className="mt-3 text-lg leading-snug">
                <a href={contact.phoneHref} className="flex min-h-11 items-center">
                  <span className="link-draw">{contact.phoneDisplay}</span>
                </a>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="flex min-h-11 items-center">
                  <span className="link-draw">WhatsApp</span>
                </a>
              </dd>
            </div>
            <div data-assumed>
              <dt className="label text-muted">Orari</dt>
              <dd className="mt-3 leading-snug">
                {hours.map(([d, h]) => (
                  <p key={d} className="mb-1.5">
                    <span className="block text-lg">{d}</span>
                    <span className="text-muted">{h}</span>
                  </p>
                ))}
              </dd>
            </div>
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row md:col-span-3">
              <a href={contact.maps} target="_blank" rel="noreferrer" className="btn bg-ink text-paper hover:bg-black">
                <i className="ri-direction-line" aria-hidden /> Indicazioni stradali
              </a>
              <a href={contact.instagram} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 px-2">
                <i className="ri-instagram-line" aria-hidden /> <span className="link-draw">{contact.instagramHandle}</span>
              </a>
            </div>
          </dl>
          <div className="group self-start overflow-hidden rounded-full md:order-1 md:col-span-4">
            <img
              src="/img/negozio.webp"
              alt="L'interno di Illusione Ottica con il bancone e le vetrine di occhiali"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[var(--ease-out-strong)] group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
