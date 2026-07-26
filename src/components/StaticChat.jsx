import { MessageCircle } from 'lucide-react'

// ===========================================================================
//  StaticChat — conversación PURAMENTE DECORATIVA (CSS, sin estado).
//
//  No es interactiva: no tiene input ni botones que hagan nada. Se usa como
//  ilustración (hero, hilo de reactivación) para NO competir con el único chat
//  funcional (DemoChat, en la sección "Pídenos cita ahora" y la burbuja).
//
//  `messages` es una lista de items:
//    { from: 'bot' | 'user', text }   -> burbuja
//    { chips: [...], active: idx }    -> fila de opciones (una marcada)
//    { note: '…' }                    -> separador centrado (p. ej. "3 días después")
// ===========================================================================
export default function StaticChat({
  clinica,
  status = 'responde en segundos',
  messages = [],
}) {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-lift"
    >
      {/* Cabecera */}
      <div className="flex items-center gap-3 bg-primary px-4 py-3 text-on-primary">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
          <MessageCircle className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold leading-tight">Asistente de {clinica}</p>
          <p className="flex items-center gap-1.5 text-xs text-on-primary/80">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" />
            {status}
          </p>
        </div>
      </div>

      {/* Conversación (ilustrativa) */}
      <div className="space-y-3 bg-primary-tint/60 px-4 py-5">
        {messages.map((m, i) => {
          if (m.note) {
            return (
              <div key={i} className="flex justify-center pt-1">
                <span className="rounded-full bg-ink/5 px-3 py-1 text-[11px] font-medium text-muted">
                  {m.note}
                </span>
              </div>
            )
          }
          if (m.chips) {
            return (
              <div key={i} className="flex flex-wrap gap-2">
                {m.chips.map((c, idx) => (
                  <span
                    key={c}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm ${
                      idx === m.active
                        ? 'bg-primary text-on-primary'
                        : 'border border-primary/25 bg-white text-primary-dark'
                    }`}
                  >
                    {c}
                  </span>
                ))}
              </div>
            )
          }
          return <Bubble key={i} side={m.from}>{m.text}</Bubble>
        })}
      </div>
    </div>
  )
}

function Bubble({ side, children }) {
  if (side === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-primary px-3.5 py-2 text-sm text-on-primary shadow-sm">
          {children}
        </div>
      </div>
    )
  }
  return (
    <div className="flex justify-start">
      <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-line bg-white px-3.5 py-2 text-sm leading-relaxed text-ink shadow-sm">
        {children}
      </div>
    </div>
  )
}
