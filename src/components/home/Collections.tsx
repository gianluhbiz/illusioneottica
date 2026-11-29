import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { collections, contact } from '../../data'

/*
 * Moment: a split-image focusing screen, like an old rangefinder. Each photo is
 * cut in two halves that slide apart; they line up as the card reaches the centre.
 */
function SplitCard({ title, img, alt, index }: { title: string; img: string; alt: string; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 58%'] })
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.4 })
  const dir = index % 2 === 0 ? 1 : -1
  const shift = useTransform(p, [0, 1], [56 * dir, 0])
  const top = useMotionTemplate`translateX(${shift}px) scale(1.14)`
  const bottomShift = useTransform(shift, (v) => -v)
  const bottom = useMotionTemplate`translateX(${bottomShift}px) scale(1.14)`
  const seam = useTransform(p, [0.6, 1], [1, 0])

  const image = (
    <img
      src={`${img}-sm.webp`}
      srcSet={`${img}-sm.webp 800w, ${img}.webp 1440w`}
      sizes="(min-width: 768px) 45vw, 100vw"
      alt={alt}
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-strong)] group-hover:scale-[1.03]"
    />
  )

  return (
    <a
      ref={ref}
      href={`${contact.whatsapp}?text=${encodeURIComponent(`Ciao, vorrei informazioni su: ${title.toLowerCase()}`)}`}
      target="_blank"
      rel="noreferrer"
      className="group block transition-transform duration-300 ease-[var(--ease-out-strong)] hover:-translate-y-0.5"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-sand">
        {reduce ? (
          image
        ) : (
          <>
            <motion.div className="absolute inset-0 [clip-path:inset(0_0_50%_0)]" style={{ transform: top }}>
              {image}
            </motion.div>
            <motion.div className="absolute inset-0 [clip-path:inset(50%_0_0_0)]" style={{ transform: bottom }} aria-hidden>
              {image}
            </motion.div>
            <motion.span
              aria-hidden
              style={{ opacity: seam }}
              className="absolute inset-x-0 top-1/2 h-px bg-paper/70"
            />
          </>
        )}
      </div>
      <h3 className="mt-4 flex items-center justify-between text-lg font-medium">
        {title}
        <i className="ri-arrow-right-up-line text-muted transition-transform duration-300 ease-[var(--ease-out-strong)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </h3>
    </a>
  )
}

export default function Collections() {
  return (
    <section className="flex flex-col justify-center py-24 md:min-h-svh md:py-20" aria-labelledby="collezioni-title">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="collezioni-title" className="display text-[clamp(2.2rem,4.4vw,4.25rem)] md:col-span-7">
            Da vista, da sole, per lei e per lui.
          </h2>
          <p className="max-w-[40ch] text-lg text-muted md:col-span-4 md:col-start-9">
            Le migliori marche di montature, più lenti a contatto e accessori. Vieni a provarle: la scelta si fa allo
            specchio.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-14 md:grid-cols-4 md:gap-6">
          {collections.map((c, i) => (
            <SplitCard key={c.title} index={i} {...c} />
          ))}
        </div>
      </div>
    </section>
  )
}
