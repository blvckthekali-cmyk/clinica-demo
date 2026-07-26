import { Clock, MessageSquareHeart, BellRing, MapPin } from 'lucide-react'
import Reveal from './Reveal.jsx'

// "Reservar con nosotros es fácil": vende el sistema, pero como ventajas para
// el paciente. [ciudad] se interpola en la última feature.
export default function WhyUs({ ciudad }) {
  const features = [
    {
      icon: Clock,
      titulo: 'Reserva en segundos',
      desc: 'Escribe y agenda tu cita al momento, sin llamar.',
    },
    {
      icon: MessageSquareHeart,
      titulo: 'Respondemos siempre',
      desc: 'Te contestamos al instante, a cualquier hora del día.',
    },
    {
      icon: BellRing,
      titulo: 'Sin olvidos',
      desc: 'Te recordamos tu cita para que no se te pase.',
    },
    {
      icon: MapPin,
      titulo: 'Cerca de ti',
      desc: `En ${ciudad}, con horario amplio.`,
    },
  ]

  return (
    <section className="bg-primary-tint/60 py-20 sm:py-24">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">Reservar con nosotros es fácil</h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.titulo} delay={i * 80}>
              <div className="flex h-full flex-col rounded-card bg-white p-6 shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-on-primary">
                  <f.icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-bold">{f.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
