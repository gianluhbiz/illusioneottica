import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { useRef, useState } from 'react'
import { freeServices } from '../../data'

const ease = [0.23, 1, 0.32, 1] as const
const easeInOut = [0.77, 0, 0.175, 1] as const

// Snellen-style rows: each line smaller than the one above it.
const sizes = [
  'text-[clamp(2.4rem,6.2vw,6.25rem)]',
  'text-[clamp(1.95rem,4.9vw,4.9rem)]',
  'text-[clamp(1.55rem,3.7vw,3.7rem)]',
  'text-[clamp(1.2rem,2.75vw,2.75rem)]',
]

/*
 * Moment: the four free services read as an eye chart. One pinned screen; as you
 * scroll, the next line comes into focus and the photo opens behind an iris.
 */
export default function EyeChart() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(freeServices.length - 1, Math.max(0, Math.floor(v * freeServices.length * 0.999)))
    if (i !== active) setActive(i)
  })

  if (reduce) return <EyeChartStill />

  const current = freeServices[active]

  return (
    <section ref={ref} className="relative h-[420svh] bg-sand" aria-labelledby="servizi-title">
      <div className="sticky top-0 flex h-svh flex-col pt-24 pb-24 md:pt-28 md:pb-12">
        <div className="wrap flex items-end justify-between gap-6">
          <h2 id="servizi-title" className="display max-w-[18ch] text-[clamp(2.2rem,4.4vw,4.25rem)]">
            Quattro servizi gratuiti, in negozio e a casa tua.
          </h2>
          <p className="label hidden shrink-0 text-muted md:block" aria-hidden>
            {String(active + 1).padStart(2, '0')} / 0{freeServices.length}
          </p>
        </div>

        <div className="wrap mt-6 grid min-h-0 flex-1 grid-rows-[minmax(0,38fr)_minmax(0,62fr)] gap-6 md:mt-10 md:grid-cols-12 md:grid-rows-1 md:gap-12">
          {/* the chart */}
          <div className="order-2 flex min-h-0 flex-col justify-between md:order-1 md:col-span-7">
            <ol className="flex flex-col gap-[1.2svh]">
              {freeServices.map((s, i) => {
                const on = i === active
                const past = i < active
                return (
                  <li key={s.chart} className="flex items-baseline gap-4 md:gap-6">
                    <span
                      className={`w-11 shrink-0 text-xs tabular-nums transition-colors duration-500 md:w-14 md:text-sm ${
                        on ? 'text-tortoise' : 'text-muted'
                      }`}
                    >
                      {s.decimi}
                    </span>
                    <span
                      className={`${sizes[i]} font-medium leading-none tracking-[0.08em] whitespace-nowrap transition-[filter,opacity,color] duration-700 ease-[var(--ease-out-strong)] ${
                        on ? 'text-ink opacity-100 blur-0' : past ? 'text-ink opacity-50 blur-[1.5px]' : 'text-ink opacity-50 blur-[5px]'
                      }`}
                    >
                      {s.chart}
                    </span>
                  </li>
                )
              })}
            </ol>

            <div className="relative mt-6 min-h-[8.5rem] border-t border-ink/15 pt-5 md:min-h-[9rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, transform: 'translateY(10px)' }}
                  animate={{ opacity: 1, transform: 'translateY(0px)', transition: { duration: 0.35, ease } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  className="grid gap-2 md:grid-cols-[1fr_auto] md:gap-8"
                >
                  <div>
                    <h3 className="text-lg font-medium md:text-xl">{current.title}</h3>
                    <p className="mt-2 max-w-[46ch] text-muted">{current.text}</p>
                  </div>
                  <span className="label self-start rounded-full border border-tortoise/40 px-3 py-1.5 text-tortoise max-md:hidden">
                    Gratuito
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* the photo: each new one opens like an aperture over the last */}
          <div className="relative order-1 min-h-0 overflow-hidden rounded-[1.75rem] bg-ink md:order-2 md:col-span-5">
            {freeServices.map((s, i) => (
              <motion.div
                key={s.img}
                className="absolute inset-0"
                style={{ zIndex: i }}
                initial={false}
                animate={{
                  clipPath: i <= active ? 'circle(75% at 50% 50%)' : 'circle(0% at 50% 50%)',
                  transform: i === active ? 'scale(1)' : 'scale(1.08)',
                }}
                transition={{ duration: 0.9, ease: easeInOut }}
              >
                <img
                  src={`${s.img}-sm.webp`}
                  srcSet={`${s.img}-sm.webp 800w, ${s.img}.webp 1440w`}
                  sizes="(min-width: 768px) 70vw, 100vw"
                  alt={s.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function EyeChartStill() {
  return (
    <section className="bg-sand py-28" aria-labelledby="servizi-title">
      <div className="wrap">
        <h2 id="servizi-title" className="display max-w-[18ch] text-[clamp(2.2rem,4.4vw,4.25rem)]">
          Quattro servizi gratuiti, in negozio e a casa tua.
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-2">
          {freeServices.map((s) => (
            <li key={s.title}>
              <img src={`${s.img}-sm.webp`} alt={s.alt} className="aspect-[4/3] w-full rounded-[1.75rem] object-cover" loading="lazy" />
              <h3 className="mt-5 text-2xl font-medium">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
