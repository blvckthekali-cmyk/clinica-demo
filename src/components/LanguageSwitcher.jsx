import { useState, useRef, useEffect } from 'react'
import { Globe, Check, ChevronDown } from 'lucide-react'
import { useLang } from '../lib/i18n.jsx'

// Selector de idioma (ES / EN / CA): botón con menú de opciones. Cambia el
// idioma de toda la web al instante. Accesible y cierra al hacer clic fuera.
export default function LanguageSwitcher() {
  const { lang, setLang, langs, t } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  const current = langs.find((l) => l.code === lang) || langs[0]

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.langLabel}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/70 px-3 py-1.5
          text-sm font-semibold text-ink backdrop-blur transition-colors hover:border-primary/40
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        <Globe className="h-4 w-4 text-primary" strokeWidth={2.2} aria-hidden="true" />
        {current.label}
        <ChevronDown
          className={`h-3.5 w-3.5 text-muted transition-transform ${open ? 'rotate-180' : ''}`}
          strokeWidth={2.4}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.langLabel}
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-line
            bg-white p-1 shadow-lift"
        >
          {langs.map((l) => {
            const active = l.code === lang
            return (
              <li key={l.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(l.code)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left
                    text-sm transition-colors hover:bg-primary-soft ${
                      active ? 'font-bold text-primary-dark' : 'font-medium text-ink'
                    }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-6 text-xs font-bold text-muted">{l.label}</span>
                    {l.name}
                  </span>
                  {active && <Check className="h-4 w-4 text-primary" strokeWidth={2.6} aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
