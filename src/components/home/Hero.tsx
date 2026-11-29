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
import { contact } from '../../data'
import { useMedia } from '../../lib/scroll'

const ease = [0.23, 1, 0.32, 1] as const

/*
 * Moment: the photograph closes into a pair of lenses as you scroll.
 * Two copies of the same photo, each clipped to one half. At rest they meet
 * seamlessly; with scroll each half shrinks into an oval lens, leaving a bridge.
 */
function useLens(p: MotionValue<number>, side: 'left' | 'right', wide: boolean) {
  const outer = wide ? 13 : 5 // % from the screen edge
  const bridge = wide ? 2.6 : 2.2 // half gap between the lenses
  const top = wide ? 22 : 40
  const bottom = wide ? 26 : 37
  const t = useTransform(p, [0, 0.8], [0, top])
  const b = useTransform(p, [0, 0.8], [0, bottom])
  const o = useTransform(p, [0, 0.8], [0, outer])
  const inn = useTransform(p, [0, 0.8], [50, 50 + bridge])
  const r = useTransform(p, [0.05, 0.8], [0, 46])
  const right = side === 'left' ? inn : o
  const left = side === 'left' ? o : inn
  return useMotionTemplate`inset(${t}% ${right}% ${b}% ${left}% round ${r}%)`
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const wide = useMedia('(min-width: 768px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 })

  const leftClip = useLens(p, 'left', wide)
  const rightClip = useLens(p, 'right', wide)
  const zoom = useTransform(p, [0, 1], [1, 1.18])
  const imgTransform = useMotionTemplate`scale(${zoom})`

  const introOpacity = useTransform(p, [0, 0.3], [1, 0])
  const introY = useTransform(p, [0, 0.3], [0, -48])
  const introTransform = useMotionTemplate`translateY(${introY}px)`
  const shade = useTransform(p, [0, 0.4], [1, 0])

  const bridgeOpacity = useTransform(p, [0.62, 0.8], [0, 1])
  const outroOpacity = useTransform(p, [0.55, 0.85], [0, 1])
  const outroBlur = useTransform(p, [0.55, 0.9], [12, 0])
  const outroFilter = useMotionTemplate`blur(${outroBlur}px)`

  const photo = (
    <img
      src="/img/corridoio.webp"
      alt="L'interno di un negozio di ottica con pareti di montature e un tavolo per la prova"
      className="absolute inset-0 h-full w-full object-cover"
      fetchPriority="high"
    />
  )

  return (
    <section ref={ref} data-dark="clear" className="relative h-[230svh] bg-ink text-paper" aria-labelledby="hero-title">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* focus pull on load: the photo starts out of focus and sharpens once */}
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { filter: 'blur(22px)', transform: 'scale(1.12)' }}
          animate={{ filter: 'blur(0px)', transform: 'scale(1)' }}
          transition={{ duration: 1.6, ease }}
        >
          {(['left', 'right'] as const).map((side) => (
            <motion.div
              key={side}
              className="absolute inset-0 will-change-[clip-path]"
              style={{ clipPath: reduce ? undefined : side === 'left' ? leftClip : rightClip }}
            >
              <motion.div className="absolute inset-0" style={{ transform: reduce ? undefined : imgTransform }}>
                {photo}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          aria-hidden
          style={{ opacity: reduce ? 1 : shade }}
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,20,.55)_0%,rgba(20,20,20,.15)_35%,rgba(20,20,20,.25)_60%,rgba(20,20,20,.85)_100%)]"
        />

        {/* the bridge of the frame, drawn once the lenses have formed */}
        {!reduce && (
          <motion.svg
            aria-hidden
            style={{ opacity: bridgeOpacity }}
            viewBox="0 0 100 20"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[2.5svh] w-[6vw] -translate-x-1/2 text-paper/70 md:top-[34%]"
          >
            <path d="M2 18 C 25 2, 75 2, 98 18" fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          </motion.svg>
        )}

        <motion.div
          style={reduce ? undefined : { opacity: introOpacity, transform: introTransform }}
          className="wrap relative flex h-full flex-col justify-end pb-28 md:pb-14"
        >
          <motion.p
            className="label mb-6 text-paper/80"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Ottica · {contact.street}, Avellino
          </motion.p>
          <h1 id="hero-title" className="display max-w-[14ch] text-[clamp(2.9rem,7.4vw,7.25rem)]">
            {['Occhiali da vista', 'e da sole, scelti', 'sul tuo viso.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { transform: 'translateY(105%)' }}
                  animate={{ transform: 'translateY(0%)' }}
                  transition={{ delay: 0.35 + i * 0.08, duration: 1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div
            className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
            initial={reduce ? false : { opacity: 0, transform: 'translateY(16px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ delay: 0.75, duration: 0.8, ease }}
          >
            <p className="max-w-md text-lg leading-snug text-paper/85">
              Check-up visivo gratuito, laboratorio in negozio e consegna a domicilio in tutta Avellino.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={contact.phoneHref} className="btn bg-paper text-ink hover:bg-white">
                <i className="ri-phone-line" aria-hidden /> Prenota il check-up
              </a>
              <a
                href={contact.maps}
                target="_blank"
                rel="noreferrer"
                className="btn border border-paper/40 text-paper max-sm:hidden hover:border-paper hover:bg-paper/10"
              >
                <i className="ri-map-pin-line" aria-hidden /> Come arrivare
              </a>
            </div>
          </motion.div>
        </motion.div>

        {!reduce && (
          <motion.p
            aria-hidden
            style={{ opacity: outroOpacity, filter: outroFilter }}
            className="display pointer-events-none absolute inset-x-0 bottom-[9svh] text-center text-[clamp(2rem,5vw,4.5rem)] md:bottom-[8svh] max-md:bottom-[14svh] max-md:px-6"
          >
            Metti in vista la tua unicità.
          </motion.p>
        )}
      </div>
    </section>
  )
}
