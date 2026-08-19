import { CalendarCheck, HeartHandshake } from 'lucide-react'
import { useChatWidget } from '../lib/chat-widget.jsx'
import { useLang } from '../lib/i18n.jsx'
import Reveal from './Reveal.jsx'

export default function About() {
  const { openChat } = useChatWidget()
  const { t } = useLang()

  return (
    <section id="nosotros" className="py-20 sm:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary-soft text-primary-dark">
            <HeartHandshake className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
          </span>
          <h2 className="mt-6 text-3xl font-semibold sm:text-4xl">{t.about.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{t.about.body}</p>
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={openChat} className="btn-primary text-base">
              <CalendarCheck className="h-5 w-5" strokeWidth={2.2} />
              {t.cta}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
