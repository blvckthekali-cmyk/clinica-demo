import { useState } from 'react'
import { X, ArrowDownRight } from 'lucide-react'
import { useLang } from '../lib/i18n.jsx'

// Franja fina y discreta de demostración. Se puede ocultar (para presentar en
// persona). No menciona la agencia: habla como si fuera la web de la clínica.
export default function DemoBanner() {
  const { t, clinica } = useLang()
  const [hidden, setHidden] = useState(false)
  if (hidden) return null

  return (
    <div className="relative z-40 bg-ink text-white">
      <div className="container-page flex items-center justify-center gap-3 py-2 text-center text-[13px]">
        <p className="leading-tight">
          <span className="font-semibold">{t.demo.label}</span>
          {t.demo.before}
          <span className="font-semibold">{clinica}</span>
          {t.demo.after}{' '}
          <ArrowDownRight className="inline h-3.5 w-3.5 align-text-bottom" aria-hidden="true" />
        </p>
        <button
          type="button"
          onClick={() => setHidden(true)}
          aria-label={t.demo.hide}
          className="absolute right-4 grid h-6 w-6 place-items-center rounded-full text-white/70
            transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
