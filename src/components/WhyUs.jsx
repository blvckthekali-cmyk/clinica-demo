import { Clock, MessageSquareHeart, BellRing, MapPin } from 'lucide-react'
import { useLang } from '../lib/i18n.jsx'
import Reveal from './Reveal.jsx'

// "Reservar con nosotros es fácil": vende el sistema, pero como ventajas para
// el paciente. La última feature interpola {ciudad} (ya resuelto en t.why).
const ICONS = [Clock, MessageSquareHeart, BellRing, MapPin]

export default function WhyUs() {
  const { t } = useLang()

  return (
    <section className="bg-primary-tint/60 py-20 sm:py-24">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">{t.why.title}</h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.features.map((f, i) => {
            const Icon = ICONS[i]
            return (
              <Reveal key={f.titulo} delay={i * 80}>
                <div className="flex h-full flex-col rounded-card bg-white p-6 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-on-primary">
                    <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-bold">{f.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
