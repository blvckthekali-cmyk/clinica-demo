import { MapPin, Clock, Phone } from 'lucide-react'
import { useLang } from '../lib/i18n.jsx'

export default function Footer() {
  const { t, clinica, inicial } = useLang()

  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-display text-lg font-semibold text-on-primary">
                {inicial}
              </span>
              <span className="text-lg font-bold tracking-tight">{clinica}</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
          </div>

          <FooterCol icon={MapPin} title={t.footer.dondeTitle}>
            {t.footer.dondeBody}
          </FooterCol>
          <FooterCol icon={Clock} title={t.footer.horarioTitle}>
            {t.footer.horarioLine}
            <br />
            {t.footer.horarioHours}
          </FooterCol>
          <FooterCol icon={Phone} title={t.footer.contactoTitle}>
            {t.footer.contactoBody}
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {clinica}
          </p>
          <p className="text-xs text-muted/80">{t.footer.demoNote}</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ icon: Icon, title, children }) {
  return (
    <div>
      <p className="flex items-center gap-2 font-bold">
        <Icon className="h-4 w-4 text-primary" strokeWidth={2} aria-hidden="true" />
        {title}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  )
}
