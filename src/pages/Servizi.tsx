import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'
import PageHero from '../components/PageHero'
import { contact } from '../data'

const easeInOut = [0.77, 0, 0.175, 1] as const

const services = [
  {
    title: 'Analisi visiva',
    text: 'Esami della vista con strumentazione aggiornata, per misurare con precisione come vedi e dirti con chiarezza se serve una correzione.',
    tags: ['Check-up gratuito', 'Su appuntamento'],
    img: '/img/esame-vista',
    alt: 'Un ottico esamina la vista di un cliente',
  },
  {
    title: 'Consulenza su misura',
    text: 'Partiamo dal tuo viso e dalle tue giornate: quante ore passi davanti a uno schermo, se guidi la sera, se fai sport. Poi scegliamo insieme lente e montatura.',
    tags: ['Occhiali da vista', 'Occhiali da sole'],
    img: '/img/prova-montatura',
    alt: 'Una persona prova una montatura davanti alla parete di occhiali',
  },
  {
    title: 'Laboratorio ottico',
    text: 'Il laboratorio è dentro il negozio: montaggio lenti, riparazioni e lucidatura senza spedire i tuoi occhiali altrove.',
    tags: ['Assistenza immediata', 'Montaggio lenti'],
    img: '/img/banco-lavoro',
    alt: 'Un tecnico al banco di lavoro illuminato da una lampada',
  },
  {
    title: 'Lenti a contatto',
    text: 'Se preferisci le lenti a contatto, la prima applicazione e il controllo li facciamo insieme in negozio, senza costi.',
    tags: ['Prima applicazione gratuita'],
    img: '/img/ritratto-sorriso',
    alt: 'Ritratto di una donna sorridente',
  },
  {
    title: 'Consegna a domicilio',
    text: 'Occhiali pronti e lenti a contatto arrivano direttamente a casa tua, senza costi, in tutta Avellino.',
    tags: ['Gratuita ad Avellino'],
    img: '/img/mani-occhiali',
    alt: 'Mani che porgono un paio di occhiali',
  },
]

const steps = [
  {
    title: 'Controllo della vista',
    text: 'Valutiamo con precisione le tue esigenze visive con strumenti aggiornati.',
  },
  {
    title: 'Scelta della montatura',
    text: 'Tra occhiali da vista e da sole delle migliori marche, cerchiamo quella che ti somiglia.',
  },
  {
    title: 'Assistenza nel tempo',
    text: 'Ti seguiamo anche dopo l’acquisto, con regolazioni e un supporto su misura.',
  },
]

/* The photograph develops once as it enters: grey and soft first, then colour. */
function Develop({ img, alt }: { img: string; alt: string }) {
  const reduce = useReducedMotion()
  return (
    <div className="group overflow-hidden rounded-[1.75rem] bg-sand">
      <motion.img
        src={`${img}-sm.webp`}
        srcSet={`${img}-sm.webp 800w, ${img}.webp 1440w`}
        sizes="(min-width: 768px) 50vw, 100vw"
        alt={alt}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[var(--ease-out-strong)] group-hover:scale-[1.03]"
        initial={reduce ? false : { filter: 'grayscale(1) contrast(0.7) brightness(1.15) blur(6px)' }}
        whileInView={{ filter: 'grayscale(0) contrast(1) brightness(1) blur(0px)' }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 1.6, ease: easeInOut }}
      />
    </div>
  )
}

function Step({ i, p, title, text }: { i: number; p: MotionValue<number>; title: string; text: string }) {
  const at = (i + 0.35) / steps.length
  const fill = useTransform(p, [at - 0.08, at], [0, 1])
  const opacity = useTransform(p, [at - 0.15, at], [0.3, 1])
  return (
    <motion.li className="relative grid grid-cols-[3rem_1fr] gap-6 md:grid-cols-[5rem_1fr]" style={{ opacity }}>
      <span className="relative z-10 grid size-12 place-items-center rounded-full border border-ink/20 bg-paper text-sm tabular-nums md:size-14">
        <motion.span className="absolute inset-0 rounded-full bg-ink" style={{ scale: fill }} aria-hidden />
        <motion.span className="relative mix-blend-difference text-paper">0{i + 1}</motion.span>
      </span>
      <div className="pb-16 md:pb-24">
        <h3 className="display text-[clamp(1.75rem,3.4vw,3rem)]">{title}</h3>
        <p className="mt-3 max-w-[44ch] text-lg text-muted">{text}</p>
      </div>
    </motion.li>
  )
}

function Method() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const line = useTransform(p, [0, 1], [0, 1])
  return (
    <section className="py-28 md:py-36" aria-labelledby="metodo-title">
      <div className="wrap grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 id="metodo-title" className="display text-[clamp(2.2rem,4.4vw,4.25rem)] md:sticky md:top-32">
            Il metodo, in tre passi.
          </h2>
        </div>
        <ol ref={ref} className="relative md:col-span-7 md:col-start-6">
          <span className="absolute top-6 bottom-24 left-6 w-px bg-ink/12 md:left-7" aria-hidden />
          <motion.span
            className="absolute top-6 bottom-24 left-6 w-px origin-top bg-ink md:left-7"
            style={{ scaleY: line }}
            aria-hidden
          />
          {steps.map((s, i) => (
            <Step key={s.title} i={i} p={p} {...s} />
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function Servizi() {
  useEffect(() => {
    document.title = 'Servizi · Illusione Ottica Avellino'
  }, [])
  return (
    <>
      <PageHero
        eyebrow="Servizi · Illusione Ottica"
        title={['Servizi per la vista', 'ad Avellino.']}
        lead="Dall'esame visivo alla riparazione in laboratorio: tutto quello che serve ai tuoi occhi e ai tuoi occhiali, in Via Piave."
        img="/img/studio-optometria"
        alt="Lo studio di optometria con la strumentazione per l'esame della vista"
      >
        <a href={contact.phoneHref} className="btn bg-paper text-ink hover:bg-white">
          <i className="ri-phone-line" aria-hidden /> Prenota il check-up
        </a>
      </PageHero>

      <section className="py-28 md:py-36" aria-labelledby="elenco-title">
        <div className="wrap">
          <h2 id="elenco-title" className="display max-w-[18ch] text-[clamp(2.2rem,4.4vw,4.25rem)]">
            Cinque servizi, un solo negozio.
          </h2>
          <div className="mt-20 grid gap-24 md:gap-32">
            {services.map((s, i) => (
              <article key={s.title} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                <div className={`md:col-span-6 ${i % 2 ? 'md:order-2 md:col-start-7' : ''}`}>
                  <Develop img={s.img} alt={s.alt} />
                </div>
                <div className={`md:col-span-5 ${i % 2 ? 'md:order-1 md:col-start-1' : 'md:col-start-8'}`}>
                  <p className="label text-tortoise">0{i + 1}</p>
                  <h3 className="display mt-4 text-[clamp(2rem,3.6vw,3.4rem)]">{s.title}</h3>
                  <p className="mt-5 text-lg text-muted">{s.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-ink/15 px-3.5 py-1.5 text-sm">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Method />

      <section data-dark className="bg-ink py-24 text-paper md:py-32" aria-labelledby="cta-title">
        <div className="wrap flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <h2 id="cta-title" className="display max-w-[14ch] text-[clamp(2.4rem,5.4vw,5.25rem)]">
            Il check-up visivo è gratuito.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={contact.phoneHref} className="btn bg-paper text-ink hover:bg-white">
              <i className="ri-phone-line" aria-hidden /> Chiama {contact.phoneDisplay}
            </a>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn border border-paper/35 hover:border-paper hover:bg-paper/10"
            >
              <i className="ri-whatsapp-line" aria-hidden /> Scrivici su WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
