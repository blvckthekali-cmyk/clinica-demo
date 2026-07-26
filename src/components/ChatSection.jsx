import { Clock3, ShieldCheck, CalendarCheck } from 'lucide-react'
import Reveal from './Reveal.jsx'
import DemoChat from './DemoChat.jsx'

// Sección "Pídenos cita ahora": el chat embebido inline. Es el centro de la demo.
export default function ChatSection({ clinica, ciudad, chatServicios }) {
  return (
    <section id="contacto" className="bg-primary-tint/60 py-20 sm:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="chip">Cita online</span>
          <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">Pídenos cita ahora</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            Sin llamadas ni esperas. Escríbenos y agenda tu cita en segundos, cuando quieras.
          </p>

          <ul className="mt-8 space-y-4">
            <Feature icon={Clock3} title="En menos de un minuto">
              Eliges servicio, día y hora en unos toques.
            </Feature>
            <Feature icon={ShieldCheck} title="Confirmación al instante">
              Recibes tu cita y un recordatorio el día antes.
            </Feature>
            <Feature icon={CalendarCheck} title="A cualquier hora">
              Disponible 24/7, también fuera del horario de la clínica.
            </Feature>
          </ul>
        </Reveal>

        <Reveal delay={160}>
          <DemoChat
            clinica={clinica}
            ciudad={ciudad}
            chatServicios={chatServicios}
            variant="inline"
          />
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
