import { useState, useRef, useEffect, useCallback } from 'react'
import { Send, MessageCircle, Check } from 'lucide-react'
import { useLang } from '../lib/i18n.jsx'
import { fmt } from '../lib/translations.js'

// ===========================================================================
//  DemoChat — chat de demostración, funcional y AISLADO.
//
//  Basado en botones (sin backend, sin IA libre) para que NUNCA se rompa
//  delante de un cliente. Reproduce el mismo flujo que el bot de Typebot:
//    saludo → pedir cita → servicio → día → hueco → nombre → confirmación.
//  Todo el texto sale de translations.js (ES/EN/CA). Se remonta con key={lang}.
//
//  === PARA CAMBIAR EL CHAT PROPIO POR TYPEBOT (más adelante) ===
//  1. Borra <DemoChat /> de aquí (y de App.jsx).
//  2. Pega el embed de Typebot (burbuja) con el ID público del bot:
//       import Typebot from 'https://cdn.jsdelivr.net/npm/@typebot.io/js@0/dist/web.js'
//       Typebot.initBubble({
//         typebot: 'TU-PUBLIC-ID',
//         theme: { button: { backgroundColor: 'var(--primary)' } },
//       })
//  ==============================================================
// ===========================================================================

export default function DemoChat({ variant = 'inline' }) {
  const { t, clinica, ciudad } = useLang()
  const c = t.chat
  const chatServicios = t.chatServicios

  const [messages, setMessages] = useState([])
  const [step, setStep] = useState('greeting') // greeting|servicio|dia|hueco|nombre|done|info
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const [hueco, setHueco] = useState('')

  const idRef = useRef(0)
  const timerRef = useRef(null)
  const scrollRef = useRef(null)
  const nextId = () => ++idRef.current

  // --- Motor de mensajes: indicador de "escribiendo…" antes de cada respuesta ---
  const botSay = useCallback((text, nextStep, delay = 850) => {
    setTyping(true)
    timerRef.current = setTimeout(() => {
      setMessages((prev) => [...prev, { id: nextId(), from: 'bot', text }])
      setTyping(false)
      if (nextStep) setStep(nextStep)
    }, delay)
  }, [])

  const userSay = useCallback((text) => {
    setMessages((prev) => [...prev, { id: nextId(), from: 'user', text }])
  }, [])

  // Saludo inicial. StrictMode (dev) monta/desmonta dos veces: usamos un timer
  // local por montaje + un guard idempotente para no duplicar ni perder el saludo.
  useEffect(() => {
    setTyping(true)
    const greeting = fmt(c.greeting, { clinica })
    const tmo = setTimeout(() => {
      setTyping(false)
      setMessages((prev) =>
        prev.length ? prev : [{ id: nextId(), from: 'bot', text: greeting }],
      )
      setStep('greeting')
    }, 500)
    return () => clearTimeout(tmo)
  }, [c.greeting, clinica])

  // Limpia cualquier "escribiendo…" pendiente al desmontar (p. ej. cerrar el popup).
  useEffect(() => () => clearTimeout(timerRef.current), [])

  // Auto-scroll al último mensaje
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, typing])

  // --- Acciones del flujo ---
  const handlePedirCita = () => {
    userSay(c.btnPedir)
    botSay(c.askServicio, 'servicio')
  }

  const handleServicio = (s) => {
    userSay(s)
    botSay(c.askDia, 'dia')
  }

  const handleDia = (d) => {
    userSay(d)
    botSay(c.askHueco, 'hueco')
  }

  const handleHueco = (h) => {
    userSay(h)
    setHueco(h)
    botSay(c.askNombre, 'nombre')
  }

  const handleNombre = (e) => {
    e?.preventDefault()
    const nombre = draft.trim()
    if (!nombre) return
    userSay(nombre)
    setDraft('')
    botSay(fmt(c.confirm, { nombre, hueco }), 'done', 1000)
  }

  const handleVerServicios = () => {
    userSay(c.btnServicios)
    const list = chatServicios.map((s) => `• ${s}`).join('\n')
    botSay(fmt(c.serviciosIntro, { list }), 'info')
  }

  const handleDonde = () => {
    userSay(c.btnDonde)
    botSay(fmt(c.donde, { ciudad }), 'info')
  }

  const handleReset = () => {
    setHueco('')
    userSay(c.otra)
    botSay(c.otraBot, 'servicio')
  }

  // --- Barra de respuestas rápidas según el paso ---
  const QuickBtn = ({ children, onClick }) => (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-primary/30 bg-white px-3.5 py-2 text-sm font-semibold
        text-primary-dark transition-colors hover:bg-primary-soft focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      {children}
    </button>
  )

  const renderQuickReplies = () => {
    if (typing) return null
    switch (step) {
      case 'greeting':
        return (
          <>
            <QuickBtn onClick={handlePedirCita}>{c.btnPedir}</QuickBtn>
            <QuickBtn onClick={handleVerServicios}>{c.btnServicios}</QuickBtn>
            <QuickBtn onClick={handleDonde}>{c.btnDonde}</QuickBtn>
          </>
        )
      case 'servicio':
        return chatServicios.map((s) => (
          <QuickBtn key={s} onClick={() => handleServicio(s)}>
            {s}
          </QuickBtn>
        ))
      case 'dia':
        return c.days.map((d) => (
          <QuickBtn key={d} onClick={() => handleDia(d)}>
            {d}
          </QuickBtn>
        ))
      case 'hueco':
        return c.slots.map((h) => (
          <QuickBtn key={h} onClick={() => handleHueco(h)}>
            {h}
          </QuickBtn>
        ))
      case 'info':
        return (
          <>
            <QuickBtn onClick={handlePedirCita}>{c.btnPedir}</QuickBtn>
            <QuickBtn onClick={handleDonde}>{c.btnDonde}</QuickBtn>
          </>
        )
      case 'done':
        return <QuickBtn onClick={handleReset}>{c.otra}</QuickBtn>
      default:
        return null
    }
  }

  const isInput = step === 'nombre' && !typing

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft ${
        variant === 'popup' ? 'h-[min(560px,70vh)]' : 'h-[520px]'
      }`}
    >
      {/* Cabecera */}
      <div className="flex items-center gap-3 border-b border-line bg-primary px-4 py-3 text-on-primary">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
          <MessageCircle className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold leading-tight">{fmt(c.assistant, { clinica })}</p>
          <p className="flex items-center gap-1.5 text-xs text-on-primary/80">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" />
            {c.statusInline}
          </p>
        </div>
      </div>

      {/* Mensajes (data-lenis-prevent: la rueda scrollea aquí, no la página) */}
      <div
        ref={scrollRef}
        data-lenis-prevent
        className="flex-1 space-y-3 overflow-y-auto bg-primary-tint/60 px-4 py-4"
      >
        {messages.map((m) =>
          m.from === 'bot' ? (
            <div key={m.id} className="flex flex-col items-start">
              <div className="max-w-[85%] animate-pop-in whitespace-pre-line rounded-2xl rounded-tl-md border border-line bg-white px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-sm">
                {m.text}
              </div>
              <span className="mt-1 flex items-center gap-1 pl-1 text-[11px] text-muted">
                <Check className="h-3 w-3 text-primary" strokeWidth={3} /> {c.answered}
              </span>
            </div>
          ) : (
            <div key={m.id} className="flex justify-end">
              <div className="max-w-[85%] animate-pop-in whitespace-pre-line rounded-2xl rounded-tr-md bg-primary px-3.5 py-2.5 text-sm leading-relaxed text-on-primary shadow-sm">
                {m.text}
              </div>
            </div>
          ),
        )}

        {typing && (
          <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-line bg-white px-3.5 py-3 text-muted shadow-sm w-fit">
            <Dot delay="0ms" />
            <Dot delay="150ms" />
            <Dot delay="300ms" />
          </div>
        )}
      </div>

      {/* Respuestas rápidas / input */}
      <div className="border-t border-line bg-white p-3">
        {isInput ? (
          <form onSubmit={handleNombre} className="flex items-center gap-2">
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={c.placeholder}
              aria-label={c.nameAria}
              className="min-w-0 flex-1 rounded-full border border-line bg-white px-4 py-2.5 text-sm
                outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="submit"
              aria-label={c.sendAria}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-on-primary
                transition-colors hover:bg-primary-dark disabled:opacity-40"
              disabled={!draft.trim()}
            >
              <Send className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </form>
        ) : (
          <div className="flex flex-wrap gap-2">{renderQuickReplies()}</div>
        )}
      </div>
    </div>
  )
}

function Dot({ delay }) {
  return (
    <span
      className="inline-block h-2 w-2 rounded-full bg-muted/70"
      style={{ animation: 'bounce-dot 1.2s infinite', animationDelay: delay }}
    />
  )
}
