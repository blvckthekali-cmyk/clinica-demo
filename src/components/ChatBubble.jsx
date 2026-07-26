import { useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { useChatWidget } from '../lib/chat-widget.jsx'
import DemoChat from './DemoChat.jsx'

// Burbuja flotante abajo a la derecha + panel emergente. Comparte estado con
// los botones "Pedir cita" a través de useChatWidget().
export default function ChatBubble({ clinica, ciudad, chatServicios }) {
  const { open, toggleChat, closeChat } = useChatWidget()

  // Cerrar con Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && closeChat()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closeChat])

  return (
    <>
      {/* Panel */}
      <div
        className={`fixed bottom-24 right-4 z-50 w-[min(380px,calc(100vw-2rem))] origin-bottom-right transition-all duration-300 sm:right-6 ${
          open
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-95 opacity-0'
        }`}
        role="dialog"
        aria-label={`Chat de ${clinica}`}
        aria-hidden={!open}
      >
        {/* Montamos el chat solo cuando se ha abierto alguna vez (mejor rendimiento) */}
        {open && (
          <DemoChat
            clinica={clinica}
            ciudad={ciudad}
            chatServicios={chatServicios}
            variant="popup"
          />
        )}
      </div>

      {/* Botón flotante */}
      <button
        type="button"
        onClick={toggleChat}
        aria-label={open ? 'Cerrar chat' : 'Abrir chat para pedir cita'}
        aria-expanded={open}
        className="fixed bottom-5 right-4 z-50 grid h-14 w-14 place-items-center rounded-full
          bg-primary text-on-primary shadow-bubble transition-all duration-300
          hover:bg-primary-dark hover:scale-105 focus-visible:outline-none focus-visible:ring-4
          focus-visible:ring-primary/30 sm:right-6"
      >
        <span className="relative">
          <MessageCircle
            className={`h-6 w-6 transition-all duration-300 ${open ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
            strokeWidth={2.2}
          />
          <X
            className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${open ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
            strokeWidth={2.2}
          />
        </span>
        {/* Pulso sutil cuando está cerrado */}
        {!open && (
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/40"
            style={{ animationDuration: '2.4s' }}
          />
        )}
      </button>
    </>
  )
}
