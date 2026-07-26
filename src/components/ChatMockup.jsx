import StaticChat from './StaticChat.jsx'

// Mockup del hero: conversación ESTÁTICA y decorativa (no funcional). El chat
// que agenda de verdad es DemoChat, en la sección "Pídenos cita ahora" y en la
// burbuja flotante. Aquí solo ilustramos, sin fotos de stock: halo + StaticChat.
export default function ChatMockup({ clinica }) {
  const messages = [
    { from: 'bot', text: '¡Hola! 👋 ¿Qué día te viene mejor para tu cita?' },
    { chips: ['Mañana', 'Esta semana', 'La próxima'], active: 1 },
    { from: 'bot', text: 'Perfecto, tengo estos huecos 👇' },
    { chips: ['Jue · 10:00', 'Jue · 17:30', 'Vie · 12:00'], active: 0 },
    { from: 'user', text: 'Jue · 10:00' },
    { from: 'bot', text: '✅ ¡Listo! Te espero el jueves a las 10:00 💚' },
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

      <StaticChat clinica={clinica} messages={messages} />
    </div>
  )
}
