import { useState, useEffect } from 'react'
import { CalendarCheck } from 'lucide-react'
import { useChatWidget } from '../lib/chat-widget.jsx'
import { useLang } from '../lib/i18n.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'

export default function Header() {
  const { openChat } = useChatWidget()
  const { t, clinica, inicial } = useLang()
  const [scrolled, setScrolled] = useState(false)

  const links = [
    { href: '#servicios', label: t.nav.servicios },
    { href: '#nosotros', label: t.nav.nosotros },
    { href: '#contacto', label: t.nav.contacto },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled ? 'border-b border-line bg-white/85 backdrop-blur-md' : 'bg-transparent'
      }`}
      style={{ minHeight: 'var(--header-h)' }}
    >
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${t.nav.home} · ${clinica}`}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-display text-lg font-semibold text-on-primary">
            {inicial}
          </span>
          <span className="max-w-[38vw] truncate text-base font-bold tracking-tight sm:text-lg">
            {clinica}
          </span>
        </a>

        {/* Navegación */}
        <nav className="hidden items-center gap-7 md:flex" aria-label={t.nav.menu}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-ink/80 transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <button type="button" onClick={openChat} className="btn-primary whitespace-nowrap text-sm">
            <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={2.2} />
            {t.cta}
          </button>
        </div>
      </div>
    </header>
  )
}
