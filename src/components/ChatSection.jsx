import { Clock3, ShieldCheck, CalendarCheck } from 'lucide-react'
import { useLang } from '../lib/i18n.jsx'
import Reveal from './Reveal.jsx'
import DemoChat from './DemoChat.jsx'

// Sección "Pídenos cita ahora": el chat embebido inline. Es el centro de la demo.
const ICONS = [Clock3, ShieldCheck, CalendarCheck]

export default function ChatSection() {
  const { t, lang } = useLang()

  return (
    <section id="contacto" className="bg-primary-tint/60 py-20 sm:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="chip">{t.contact.chip}</span>
          <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">{t.contact.title}</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{t.contact.subtitle}</p>

          <ul className="mt-8 space-y-4">
            {t.contact.features.map((f, i) => {
              const Icon = ICONS[i]
              return (
                <Feature key={f.titulo} icon={Icon} title={f.titulo}>
                  {f.desc}
                </Feature>
              )
            })}
          </ul>
        </Reveal>

        <Reveal delay={160}>
          {/* key={lang}: reinicia la conversación en el idioma elegido */}
          <DemoChat key={lang} variant="inline" />
        </Reveal>
      </div>
    </section>
  )
}

function Feature({ icon: Icon, title, children }) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-primary shadow-soft">
        <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
      </span>
      <div>
        <p className="font-bold">{title}</p>
        <p className="text-sm leading-relaxed text-muted">{children}</p>
      </div>
    </li>
  )
}
