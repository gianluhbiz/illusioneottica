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
import { useMedia } from '../../lib/scroll'

const IMG = '/img/boutique-verde'

/*
 * Moment: reeded glass. The photo sits behind vertical glass ribs, each rib
 * stretching and shifting its own slice; as the section reaches the centre of
 * the screen the ribs flatten and the picture reads clean.
 */
function Rib({ i, n, p }: { i: number; n: number; p: MotionValue<number> }) {
  const wave = Math.sin((i / n) * Math.PI * 3.2)
  const shift = useTransform(p, [0, 1], [wave * 38, 0]) // % of a rib's width
  const stretch = useTransform(p, [0, 1], [1.9 + Math.abs(wave) * 0.6, 1])
  const transform = useMotionTemplate`translateX(${shift}%) scaleX(${stretch})`
  const sheen = useTransform(p, [0.55, 1], [1, 0])

  return (
    <div className="absolute inset-y-0 overflow-hidden" style={{ left: `${(i / n) * 100}%`, width: `${100 / n + 0.05}%` }}>
      <motion.div
        className="absolute inset-y-0 will-change-transform"
        style={{
          left: `${-i * 100}%`,
          width: `${n * 100}%`,
          transformOrigin: `${((i + 0.5) / n) * 100}% 50%`,
          transform,
        }}
      >
        <img src={`${IMG}.webp`} alt="" className="h-full w-full object-cover" loading="lazy" />
      </motion.div>
      <motion.span
        aria-hidden
        style={{ opacity: sheen }}
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.28),rgba(255,255,255,.18)_38%,rgba(255,255,255,0)_60%,rgba(0,0,0,.22))]"
      />
    </div>
  )
}

function ReededPhoto() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const wide = useMedia('(min-width: 768px)')
  const n = wide ? 14 : 9
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 55%'] })
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 })

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Il bancone e le vetrine di una boutique di ottica con pareti verdi"
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-ink md:aspect-auto md:h-full"
    >
      {reduce ? (
        <img src={`${IMG}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      ) : (
        Array.from({ length: n }, (_, i) => <Rib key={`${n}-${i}`} i={i} n={n} p={p} />)
      )}
    </div>
  )
}

export default function FocusStatement() {
  return (
    <section className="flex items-center py-24 md:min-h-svh md:py-20" aria-labelledby="visione-title">
      <div className="wrap grid gap-12 md:h-[calc(100svh-10rem)] md:grid-cols-12 md:gap-16">
        <div className="flex flex-col justify-center md:col-span-6">
          <p className="text-xl font-medium text-tortoise md:text-2xl">Come scegliamo le montature</p>
          <h2 id="visione-title" className="display mt-6 text-[clamp(2.2rem,4.4vw,4.25rem)] leading-[1.02] text-balance">
            Collezioni fuori dall'ordinario, adattate a te.
          </h2>
          <p className="mt-8 max-w-[46ch] text-lg text-muted">
            Cerchiamo montature lavorate con cura artigianale, da vista e da sole, delle migliori marche. Poi le
            adattiamo a te: misure, lenti, abitudini e il modo in cui guardi il mondo.
          </p>
        </div>
        <div className="md:col-span-6">
          <ReededPhoto />
        </div>
      </div>
    </section>
  )
}
