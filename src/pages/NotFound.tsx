import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { Link } from 'react-router'

/* 404: the number is out of focus and sharpens as the pointer nears it. */
export default function NotFound() {
  const reduce = useReducedMotion()
  const d = useMotionValue(1)
  const ds = useSpring(d, { stiffness: 120, damping: 20 })
  const blur = useTransform(ds, [0, 1], [0, 10])
  const filter = useMotionTemplate`blur(${blur}px)`

  useEffect(() => {
    document.title = 'Pagina non trovata · Illusione Ottica'
    if (reduce) return
    const on = (e: PointerEvent) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy) / Math.hypot(cx, cy)
      d.set(Math.min(1, dist * 1.2))
    }
    // touch: focus slowly by itself
    const t = window.setTimeout(() => d.set(0), 1400)
    window.addEventListener('pointermove', on)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('pointermove', on)
    }
  }, [d, reduce])

  return (
    <section data-dark className="flex min-h-svh items-center bg-ink pt-24 pb-24 text-paper" aria-labelledby="page-title">
      <div className="wrap text-center">
        <motion.p
          aria-hidden
          style={reduce ? undefined : { filter }}
          className="display text-[clamp(8rem,30vw,24rem)] leading-[0.8] tracking-[-0.06em]"
        >
          404
        </motion.p>
        <h1 id="page-title" className="display mt-10 text-[clamp(2rem,4vw,3.5rem)]">
          Questa pagina è fuori fuoco.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-paper/70">
          L'indirizzo non esiste o è stato spostato. Torna alla home e ripartiamo da lì.
        </p>
        <Link to="/" className="btn mt-10 bg-paper text-ink hover:bg-white">
          <i className="ri-arrow-left-line" aria-hidden /> Torna alla home
        </Link>
      </div>
    </section>
  )
}
