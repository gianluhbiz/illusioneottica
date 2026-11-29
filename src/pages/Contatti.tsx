import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState, type FormEvent } from 'react'
import { contact, hours } from '../data'

const ease = [0.23, 1, 0.32, 1] as const

const reasons = ['Check-up visivo', 'Occhiali da vista', 'Occhiali da sole', 'Lenti a contatto', 'Riparazione']

export default function Contatti() {
  const reduce = useReducedMotion()
  const [reason, setReason] = useState(reasons[0])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({})

  useEffect(() => {
    document.title = 'Contatti · Illusione Ottica Avellino'
  }, [])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (name.trim().length < 2) next.name = 'Scrivi il tuo nome.'
    if (message.trim().length < 5) next.message = 'Scrivi due parole su cosa ti serve.'
    setErrors(next)
    if (Object.keys(next).length) return
    const text = `Ciao, sono ${name.trim()}. ${reason}: ${message.trim()}`
    window.open(`${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, transform: 'translateY(18px)' },
          animate: { opacity: 1, transform: 'translateY(0px)' },
          transition: { delay: 0.15 + i * 0.07, duration: 0.7, ease },
        }

  return (
    <>
      <section className="pt-36 pb-20 md:pt-44 md:pb-28" aria-labelledby="page-title">
        <div className="wrap">
          <motion.p className="label text-tortoise" {...rise(0)}>
            Contatti
          </motion.p>
          <motion.h1 id="page-title" className="display mt-6 max-w-[13ch] text-[clamp(2.9rem,7.4vw,7rem)]" {...rise(1)}>
            Passa in negozio o scrivici.
          </motion.h1>

          <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-10">
            <motion.div className="grid content-start gap-10 md:col-span-5" {...rise(2)}>
              <div>
                <p className="label text-muted">Telefono</p>
                <a href={contact.phoneHref} className="display link-draw mt-3 inline-block text-[clamp(2rem,3.6vw,3.25rem)]">
                  {contact.phoneDisplay}
                </a>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="label text-muted">Indirizzo</p>
                  <p className="mt-3 text-lg leading-snug">
                    {contact.street}
                    <br />
                    {contact.city}
                  </p>
                  <a href={contact.maps} target="_blank" rel="noreferrer" className="link-draw mt-2 inline-flex items-center gap-1.5 text-tortoise">
                    Indicazioni stradali <i className="ri-arrow-right-up-line" aria-hidden />
                  </a>
                </div>
                <div data-assumed>
                  <p className="label text-muted">Orari</p>
                  {hours.map(([d, h]) => (
                    <p key={d} className="mt-3 leading-snug">
                      <span className="block text-lg">{d}</span>
                      <span className="text-muted">{h}</span>
                    </p>
                  ))}
                </div>
              </div>
              <ul className="flex flex-wrap gap-3">
                {[
                  { href: contact.whatsapp, icon: 'ri-whatsapp-line', label: 'WhatsApp' },
                  { href: contact.instagram, icon: 'ri-instagram-line', label: 'Instagram' },
                  { href: contact.facebook, icon: 'ri-facebook-circle-line', label: 'Facebook' },
                ].map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="btn border border-ink/20 hover:border-ink hover:bg-ink/5">
                      <i className={s.icon} aria-hidden /> {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.form
              onSubmit={submit}
              noValidate
              className="rounded-[1.75rem] bg-sand p-6 md:col-span-6 md:col-start-7 md:p-10"
              {...rise(3)}
            >
              <h2 className="text-2xl font-medium">Scrivici su WhatsApp</h2>
              <p className="mt-2 text-muted">Il messaggio si apre già pronto in WhatsApp: ti basta premere invia.</p>

              <fieldset className="mt-8">
                <legend className="label text-muted">Ti serve</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {reasons.map((r) => (
                    <label
                      key={r}
                      className={`relative cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-colors duration-200 ${
                        reason === r ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:border-ink/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="reason"
                        value={r}
                        checked={reason === r}
                        onChange={() => setReason(r)}
                        className="absolute inset-0 cursor-pointer opacity-0"
                      />
                      {r}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-8">
                <label htmlFor="f-name" className="label text-muted">
                  Nome
                </label>
                <input
                  id="f-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'f-name-err' : undefined}
                  className="mt-2 block min-h-12 w-full rounded-xl border border-ink/15 bg-paper px-4 text-base outline-none transition-colors focus:border-ink"
                />
                {errors.name && (
                  <p id="f-name-err" className="mt-2 text-sm text-tortoise">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="mt-6">
                <label htmlFor="f-msg" className="label text-muted">
                  Messaggio
                </label>
                <textarea
                  id="f-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'f-msg-err' : undefined}
                  className="mt-2 block w-full resize-none rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base outline-none transition-colors focus:border-ink"
                />
                {errors.message && (
                  <p id="f-msg-err" className="mt-2 text-sm text-tortoise">
                    {errors.message}
                  </p>
                )}
              </div>
              <button type="submit" className="btn mt-8 w-full bg-ink text-paper hover:bg-black sm:w-auto">
                <i className="ri-whatsapp-line" aria-hidden /> Apri il messaggio
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32" aria-label="Mappa">
        <div className="wrap">
          <div className="overflow-hidden rounded-[2rem] bg-sand">
            <iframe
              title="Mappa: Illusione Ottica, Via Piave, Avellino"
              src={contact.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[60svh] w-full grayscale-[0.85] contrast-[1.05]"
            />
          </div>
        </div>
      </section>
    </>
  )
}
