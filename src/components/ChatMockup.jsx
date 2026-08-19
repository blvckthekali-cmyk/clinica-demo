import { useLang } from '../lib/i18n.jsx'
import { fmt } from '../lib/translations.js'
import StaticChat from './StaticChat.jsx'

// Mockup del hero: conversación ESTÁTICA y decorativa (no funcional). El chat
// que agenda de verdad es DemoChat, en la sección "Pídenos cita ahora" y en la
// burbuja flotante. Aquí solo ilustramos, sin fotos de stock: halo + StaticChat.
export default function ChatMockup() {
  const { t, clinica } = useLang()

  const messages = [
    { from: 'bot', text: t.mockup.m1 },
    { chips: t.chat.days, active: 1 },
    { from: 'bot', text: t.mockup.m2 },
    { chips: t.chat.slots, active: 0 },
    { from: 'user', text: t.chat.slots[0] },
    { from: 'bot', text: t.mockup.m3 },
  ]

  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Halo suave detrás */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-primary-soft/70 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-4 -top-4 -z-10 h-24 w-24 rounded-full bg-accent/20 blur-xl"
      />

      <StaticChat title={fmt(t.chat.assistant, { clinica })} status={t.chat.status} messages={messages} />
    </div>
  )
}
