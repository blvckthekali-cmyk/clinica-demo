import { useEffect } from 'react'
import Lenis from 'lenis'

// ===========================================================================
//  Smooth scroll con Lenis.
//  - Se desactiva si el usuario prefiere movimiento reducido (accesibilidad).
//  - En móvil deja el scroll táctil NATIVO (mejor inercia); solo suaviza rueda.
//  - Intercepta los enlaces de ancla (#servicios…) y hace scroll con offset
//    para compensar el header sticky. Los contenedores con [data-lenis-prevent]
//    (p. ej. el scroll interno del chat) siguen scrolleando de forma normal.
// ===========================================================================
export function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Offset del header sticky (lee --header-h de :root; +12px de aire).
    const headerOffset = () => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue('--header-h')
      const h = parseInt(raw, 10)
      return -(Number.isFinite(h) ? h : 68) - 12
    }

    // Anclas: scroll suave con Lenis en vez del salto nativo.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
      const link = e.target.closest('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href')
      if (!hash || hash === '#') return
      if (hash === '#top') {
        e.preventDefault()
        lenis.scrollTo(0)
        return
      }
      const target = document.querySelector(hash)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: headerOffset() })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])
}
