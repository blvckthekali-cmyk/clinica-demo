import { CalendarCheck, ArrowDown, Star, Users, Zap } from 'lucide-react'
import { useChatWidget } from '../lib/chat-widget.jsx'
import { useLang } from '../lib/i18n.jsx'
import ChatMockup from './ChatMockup.jsx'
import Reveal from './Reveal.jsx'

export default function Hero() {
  const { openChat } = useChatWidget()
  const { t } = useLang()

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Fondo: degradado suave + formas abstractas (sin fotos de stock) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-tint/80 via-white to-white" />
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary-soft/60 blur-3xl" />
        <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-8 lg:py-24">
        {/* Columna de texto */}
        <div>
          <Reveal>
            <span className="chip">{t.kicker}</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
              {t.titular}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{t.hero.subtitle}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={openChat} className="btn-primary text-base">
                <CalendarCheck className="h-5 w-5" strokeWidth={2.2} />
                {t.hero.ctaPrimary}
              </button>
              <a href="#servicios" className="btn-secondary text-base">
                {t.hero.ctaSecondary}
                <ArrowDown className="h-4 w-4" strokeWidth={2.2} />
              </a>
            </div>
          </Reveal>

          {/* Chips de confianza */}
          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <Star className="h-4 w-4 fill-accent text-accent" /> {t.hero.rating}
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" /> {t.hero.patients}
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" /> {t.hero.speed}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Columna del mockup */}
        <Reveal delay={200} className="lg:pl-6">
          <ChatMockup />
        </Reveal>
      </div>
    </section>
  )
}
