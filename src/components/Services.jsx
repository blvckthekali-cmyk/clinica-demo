import { useLang } from '../lib/i18n.jsx'
import Reveal from './Reveal.jsx'

// Tarjetas de servicios (dependen de ?tipo= e idioma). Cada servicio trae su
// propio icono de línea de Lucide (definido en translations.js). Nunca emojis.
export default function Services() {
  const { t } = useLang()

  return (
    <section id="servicios" className="py-20 sm:py-24">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">{t.services.title}</h2>
          <p className="mt-3 text-lg text-muted">{t.services.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.servicios.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.titulo} delay={i * 80}>
                <article className="card card-hover h-full">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary-dark">
                    <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{s.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
