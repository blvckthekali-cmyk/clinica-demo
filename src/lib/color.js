// ===========================================================================
//  Sistema de color dinámico
//  El color primario llega por ?color= en tiempo de ejecución. A partir de él
//  derivamos toda la paleta (tintes claros + variante oscura) con funciones de
//  mezcla, y la publicamos como variables CSS (tripletes RGB) en :root para que
//  Tailwind y los estilos la usen. No se piden variantes como parámetro.
// ===========================================================================

const DEFAULT_PRIMARY = '#1F6F5C' // verde-teal clínico premium (por defecto)

// Tokens fijos del sistema de diseño (no dependen de la marca)
const INK = '#25292B' // texto principal
const MUTED = '#6B7280' // texto suave
const ACCENT = '#C0A15E' // dorado premium sutil
const LINE = '#E7E9EA' // bordes/líneas sutiles

/** '#1F6F5C' | '1F6F5C' | '#1f6' -> {r,g,b}  (null si no es válido) */
export function hexToRgb(hex) {
  if (typeof hex !== 'string') return null
  let h = hex.trim().replace(/^#/, '')
  if (h.length === 3) {
    h = h
      .split('')
      .map((c) => c + c)
      .join('')
  }
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  }
}

/** Mezcla lineal de dos colores. amount 0 = a, 1 = b. */
function mix(a, b, amount) {
  const t = Math.max(0, Math.min(1, amount))
  return {
    r: Math.round(a.r + (b.r - a.r) * t),
    g: Math.round(a.g + (b.g - a.g) * t),
    b: Math.round(a.b + (b.b - a.b) * t),
  }
}

const WHITE = { r: 255, g: 255, b: 255 }
const BLACK = { r: 0, g: 0, b: 0 }

const lighten = (rgb, amount) => mix(rgb, WHITE, amount)
const darken = (rgb, amount) => mix(rgb, BLACK, amount)

/** Luminancia relativa (WCAG) para decidir el color de texto sobre la marca. */
function luminance({ r, g, b }) {
  const chan = (v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b)
}

const triplet = ({ r, g, b }) => `${r} ${g} ${b}`

/**
 * Construye la paleta completa a partir de un color primario (hex).
 * Devuelve un mapa de variable CSS -> triplete "r g b".
 */
export function buildPalette(colorParam) {
  const primary = hexToRgb(colorParam) || hexToRgb(DEFAULT_PRIMARY)

  const ink = hexToRgb(INK)
  const muted = hexToRgb(MUTED)
  const accent = hexToRgb(ACCENT)
  const line = hexToRgb(LINE)

  // Texto sobre el color de marca: blanco si la marca es oscura, tinta si es clara.
  const onPrimary = luminance(primary) > 0.55 ? ink : WHITE

  return {
    '--c-primary': triplet(primary),
    '--c-primary-dark': triplet(darken(primary, 0.2)),
    '--c-primary-soft': triplet(lighten(primary, 0.82)), // fondos suaves / chips
    '--c-primary-tint': triplet(lighten(primary, 0.94)), // secciones alternas
    '--c-on-primary': triplet(onPrimary),
    '--c-ink': triplet(ink),
    '--c-muted': triplet(muted),
    '--c-accent': triplet(accent),
    '--c-line': triplet(line),
  }
}

/** Aplica la paleta al documento (variables CSS en :root). */
export function applyPalette(colorParam) {
  const palette = buildPalette(colorParam)
  const root = document.documentElement
  for (const [key, value] of Object.entries(palette)) {
    root.style.setProperty(key, value)
  }
  return palette
}
