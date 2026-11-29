import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useMedia } from '../../lib/scroll'

const ZOOM = 2.3
const SRC = '/img/parete-mattoni'

/*
 * Moment: a loupe over the frame wall. With a mouse it follows the pointer;
 * on touch (or when the pointer is away) it drifts across the wall as you scroll.
 */
function Loupe() {
  const frame = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const [size, setSize] = useState({ w: 0, h: 0 })
  const hovering = useRef(false)
  const r = fine ? 96 : 66

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.5 })
  const y = useSpring(my, { stiffness: 260, damping: 28, mass: 0.5 })

  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const place = (v: number) => {
    if (hovering.current || !size.w) return
    // a gentle S across the wall
    mx.set(size.w * (0.28 + 0.44 * v))
    my.set(size.h * (0.22 + 0.56 * v) + Math.sin(v * Math.PI * 2) * size.h * 0.04)
  }
  useMotionValueEvent(scrollYProgress, 'change', place)

  useEffect(() => {
    const el = frame.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (size.w) {
      const v = scrollYProgress.get()
      mx.jump(size.w * (0.28 + 0.44 * v))
      my.jump(size.h * (0.22 + 0.56 * v))
    }
  }, [size, mx, my, scrollYProgress])

  const lensT = useTransform([x, y], ([a, b]: number[]) => `translate(${a - r}px, ${b - r}px)`)
  const innerT = useTransform([x, y], ([a, b]: number[]) => `translate(${-(a * ZOOM - r)}px, ${-(b * ZOOM - r)}px)`)

  return (
    <div
      ref={frame}
      className={`relative h-full min-h-[60svh] overflow-hidden rounded-[1.75rem] bg-ink ${fine && !reduce ? 'cursor-none' : ''}`}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !frame.current) return
        hovering.current = true
        const b = frame.current.getBoundingClientRect()
        mx.set(e.clientX - b.left)
        my.set(e.clientY - b.top)
      }}
      onPointerLeave={() => {
        hovering.current = false
        place(scrollYProgress.get())
      }}
    >
      <img
        src={`${SRC}-sm.webp`}
        srcSet={`${SRC}-sm.webp 800w, ${SRC}.webp 960w`}
        sizes="(min-width: 768px) 45vw, 100vw"
        alt="Una parete di mattoni con mensole piene di montature da vista"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!reduce && size.w > 0 && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 overflow-hidden rounded-full shadow-[0_18px_50px_-12px_rgba(0,0,0,.6)] ring-1 ring-paper/70"
          style={{ width: r * 2, height: r * 2, transform: lensT }}
        >
          <motion.img
            src={`${SRC}.webp`}
            alt=""
            className="absolute top-0 left-0 max-w-none object-cover"
            style={{ width: size.w * ZOOM, height: size.h * ZOOM, transform: innerT }}
          />
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,.28),transparent_45%)]" />
        </motion.div>
      )}
    </div>
  )
}

export default function InStore() {
  return (
    <section className="bg-ink py-24 text-paper md:py-32" data-dark aria-labelledby="negozio-title">
      <div className="wrap grid gap-12 md:min-h-[calc(100svh-16rem)] md:grid-cols-12 md:gap-16">
        <div className="flex flex-col md:col-span-5">
          <h2 id="negozio-title" className="display text-[clamp(2.2rem,4.4vw,4.25rem)]">
            Analisi visiva e consulenza, una persona alla volta.
          </h2>
          <dl className="mt-12 grid gap-8 border-t border-paper/15 pt-8">
            <div>
              <dt className="flex items-center gap-3 text-lg font-medium">
                <i className="ri-eye-line text-tortoise-soft" aria-hidden /> Analisi visiva
              </dt>
              <dd className="mt-2 max-w-[42ch] text-paper/70">
                Esami della vista con strumentazione aggiornata, per sapere con precisione come vedi oggi.
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-3 text-lg font-medium">
                <i className="ri-glasses-2-line text-tortoise-soft" aria-hidden /> Consulenza su misura
              </dt>
              <dd className="mt-2 max-w-[42ch] text-paper/70">
                Lente e montatura scelte sul tuo viso e sulle tue giornate: lavoro, guida, schermi, sport.
              </dd>
            </div>
          </dl>
          <Link to="/servizi" className="btn mt-12 self-start bg-paper text-ink hover:bg-white">
            Scopri i servizi <i className="ri-arrow-right-line" aria-hidden />
          </Link>
        </div>
        <div className="md:col-span-7">
          <Loupe />
        </div>
      </div>
    </section>
  )
}
