import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

const ease = [0.23, 1, 0.32, 1] as const

/* Secondary page hero: the photo sharpens on load; on scroll the frame closes
   into a rounded lens edge while the photo keeps a slow zoom. */
export default function PageHero({
  eyebrow,
  title,
  lead,
  img,
  alt,
  children,
}: {
  eyebrow: string
  title: string[]
  lead: string
  img: string
  alt: string
  children?: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const inset = useTransform(scrollYProgress, [0, 1], [0, 4])
  const round = useTransform(scrollYProgress, [0, 1], [0, 48])
  const clipPath = useMotionTemplate`inset(${inset}% ${inset}% 0% ${inset}% round 0 0 ${round}px ${round}px)`
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const transform = useMotionTemplate`scale(${zoom})`

  return (
    <section ref={ref} data-dark="clear" className="relative h-[88svh] min-h-[34rem] bg-paper text-paper" aria-labelledby="page-title">
      <motion.div className="absolute inset-0 overflow-hidden bg-ink" style={reduce ? undefined : { clipPath }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { filter: 'blur(18px)' }}
          animate={{ filter: 'blur(0px)' }}
          transition={{ duration: 1.3, ease }}
        >
          <motion.img
            src={`${img}.webp`}
            srcSet={`${img}-sm.webp 800w, ${img}.webp 1440w`}
            sizes="100vw"
            alt={alt}
            className="h-full w-full object-cover"
            style={reduce ? undefined : { transform }}
            fetchPriority="high"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,20,.5),rgba(20,20,20,.1)_40%,rgba(20,20,20,.8))]" />
      </motion.div>
      <div className="wrap relative flex h-full flex-col justify-end pb-28 md:pb-16">
        <p className="label mb-6 text-paper/80">{eyebrow}</p>
        <h1 id="page-title" className="display text-[clamp(2.75rem,7vw,6.75rem)]">
          {title.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={reduce ? false : { transform: 'translateY(105%)' }}
                animate={{ transform: 'translateY(0%)' }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.9, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-lg text-lg leading-snug text-paper/85">{lead}</p>
          {children}
        </div>
      </div>
    </section>
  )
}
