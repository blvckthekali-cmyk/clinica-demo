import { createContext, useContext, useState, useCallback } from 'react'

// Contexto ligero para abrir/cerrar el chat flotante desde cualquier botón
// "Pedir cita" (header, hero, etc.) sin acoplar componentes.
const ChatWidgetContext = createContext(null)

export function ChatWidgetProvider({ children }) {
  const [open, setOpen] = useState(false)
  const openChat = useCallback(() => setOpen(true), [])
  const closeChat = useCallback(() => setOpen(false), [])
  const toggleChat = useCallback(() => setOpen((v) => !v), [])

  return (
    <ChatWidgetContext.Provider value={{ open, openChat, closeChat, toggleChat }}>
      {children}
    </ChatWidgetContext.Provider>
  )
}

export function useChatWidget() {
  const ctx = useContext(ChatWidgetContext)
  if (!ctx) throw new Error('useChatWidget debe usarse dentro de ChatWidgetProvider')
  return ctx
}
