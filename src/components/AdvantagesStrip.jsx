import { Timer, BellRing, Clock } from 'lucide-react'
import Reveal from './Reveal.jsx'

// Franja de ventajas (en clave de clínica). Acento premium contenido:
// una sola banda en color de marca, justo debajo del hero.
export default function AdvantagesStrip() {
  const items = [
    { icon: Timer, text: 'Respuesta en menos de 1 minuto' },
    { icon: BellRing, text: 'Recordatorios automáticos' },
    { icon: Clock, text: 'Atención 24/7' },
  ]

  return (
    <section aria-label="Ventajas" className="bg-primary text-on-primary">
      <div className="container-page">
        <Reveal>
          <ul className="flex flex-col divide-y divide-white/15 sm:flex-row sm:items-center sm:justify-center sm:gap-x-10 sm:divide-y-0 sm:py-5 lg:gap-x-16">
            {items.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center justify-center gap-2.5 py-3.5 sm:py-0">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15">
                  <Icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold sm:text-base">{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
