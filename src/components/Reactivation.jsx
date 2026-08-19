import { MessageCircleReply } from 'lucide-react'
import { useLang } from '../lib/i18n.jsx'
import { fmt } from '../lib/translations.js'
import StaticChat from './StaticChat.jsx'
import Reveal from './Reveal.jsx'

// Hilo corto (decorativo) de recuperación: un paciente preguntó y no reservó,
// y le escribimos para encontrarle un hueco. Ventaja para el paciente, en clave
// de clínica (sin nada de agencia).
export default function Reactivation() {
  const { t, clinica } = useLang()

  const messages = [
    { note: t.react.note },
    { from: 'bot', text: fmt(t.react.m1, { servicio: t.reactivacion }) },
    { from: 'user', text: t.react.m2 },
    { from: 'bot', text: t.react.m3 },
  ]

  return (
    <section className="py-20 sm:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
        <Reveal>
          <span className="chip">
            <MessageCircleReply className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            {t.react.chip}
          </span>
          <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">{t.react.title}</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{t.react.subtitle}</p>
        </Reveal>

        <Reveal delay={160} className="lg:pl-6">
          <div className="mx-auto w-full max-w-sm">
            <StaticChat
              title={fmt(t.chat.assistant, { clinica })}
              status={t.react.status}
              messages={messages}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
