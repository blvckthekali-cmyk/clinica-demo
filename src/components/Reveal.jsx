import { useEffect, useRef, useState } from 'react'

// Envoltorio de scroll-reveal (fade + slide-up) con IntersectionObserver.
// Robusto: revela de inmediato lo que ya está en viewport (sin depender del
// primer callback de IO) y lleva un salvavidas por timeout para GARANTIZAR que
// el contenido nunca se quede invisible aunque IO falle o se retrase.
// El respeto a prefers-reduced-motion se resuelve en CSS (.reveal).
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Sin soporte de IO: mostrar directamente.
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    // Lo que ya está en pantalla al cargar (hero, primeras secciones) se revela
    // al instante, sin esperar a IO.
    const rect = el.getBoundingClientRect()
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0
    if (inView) {
      setVisible(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)

    // Salvavidas: si IO no dispara (algunos entornos no pintan frames), el
    // contenido aparece igualmente pasado un momento. Nunca queda oculto.
    const failsafe = setTimeout(() => setVisible(true), 1400)

    return () => {
      io.disconnect()
      clearTimeout(failsafe)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
