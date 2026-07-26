import { MessageCircleReply } from 'lucide-react'
import StaticChat from './StaticChat.jsx'
import Reveal from './Reveal.jsx'

// Hilo corto (decorativo) de recuperación: un paciente preguntó y no reservó,
// y le escribimos para encontrarle un hueco. Ventaja para el paciente, en clave
// de clínica (sin nada de agencia).
export default function Reactivation({ clinica, reactivacion = 'un tratamiento' }) {
  const messages = [
    { note: '3 días después de tu consulta' },
    {
      from: 'bot',
      text: `Hola María 👋 Vi que preguntaste por ${reactivacion} y no llegamos a agendar. ¿Te busco un hueco esta semana?`,
    },
    { from: 'user', text: 'Sí, ¿el jueves?' },
    { from: 'bot', text: '✅ Hecho: jueves a las 10:00. ¡Te espero! 💚' },
  ]

  return (
    <section className="py-20 sm:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
        <Reveal>
          <span className="chip">
            <MessageCircleReply className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            No te quedas sin tu cita
          </span>
          <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">
            ¿Preguntaste y no reservaste? Te escribimos.
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            Si nos consultas y no llegas a agendar, te recordamos que sigues teniendo hueco y te
            ayudamos a encontrar el día que mejor te venga. Sin llamadas y sin que tengas que
            acordarte tú.
          </p>
        </Reveal>

        <Reveal delay={160} className="lg:pl-6">
          <div className="mx-auto w-full max-w-sm">
            <StaticChat clinica={clinica} status="te escribimos nosotros" messages={messages} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
