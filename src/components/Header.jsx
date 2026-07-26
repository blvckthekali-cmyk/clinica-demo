import { useState, useEffect } from 'react'
import { CalendarCheck } from 'lucide-react'
import { useChatWidget } from '../lib/chat-widget.jsx'

const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header({ clinica, inicial }) {
  const { openChat } = useChatWidget()
  const [scrolled, setScrolled] = useState(false)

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
        <a href="#top" className="flex items-center gap-2.5" aria-label={`Inicio · ${clinica}`}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-display text-lg font-semibold text-on-primary">
            {inicial}
          </span>
          <span className="max-w-[42vw] truncate text-base font-bold tracking-tight sm:text-lg">
            {clinica}
          </span>
        </a>

        {/* Navegación */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-ink/80 transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button type="button" onClick={openChat} className="btn-primary text-sm">
          <CalendarCheck className="h-4 w-4" strokeWidth={2.2} />
          Pedir cita
        </button>
      </div>
    </header>
  )
}
