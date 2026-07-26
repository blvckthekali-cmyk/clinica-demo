// ===========================================================================
//  Configuración por URL
//  La web se personaliza con 4 parámetros:
//    ?clinica=  -> nombre de la clínica (logo, hero, chat, footer)
//    ?tipo=     -> estetica (def.) | dental | fisio  (servicios + copy)
//    ?color=    -> color de marca en hex (recolorea toda la web)
//    ?ciudad=   -> ciudad (sustituye "tu ciudad" en todo el sitio)
//  URLSearchParams ya decodifica %20 y %23 automáticamente.
// ===========================================================================

import {
  Sparkles,
  Zap,
  Flower2,
  ClipboardCheck,
  Smile,
  Gem,
  HandHeart,
  Activity,
  Waves,
} from 'lucide-react'

const DEFAULT_CIUDAD = 'tu ciudad'

// Contenido por sector. Cada preset define el copy del hero y los servicios,
// tanto las tarjetas de la sección (con su icono propio) como los botones del
// chat. `reactivacion` es el tratamiento que aparece en el hilo de recuperación.
const PRESETS = {
  estetica: {
    kicker: 'Estética & Bienestar',
    titular: 'Tu piel, en las mejores manos.',
    servicios: [
      { titulo: 'Limpieza facial', desc: 'Piel limpia, luminosa y cuidada en una sesión.', icon: Sparkles },
      { titulo: 'Depilación láser', desc: 'Resultados duraderos con la última tecnología.', icon: Zap },
      { titulo: 'Tratamientos corporales', desc: 'Cuidamos tu cuerpo con protocolos a medida.', icon: Flower2 },
      { titulo: 'Valoración gratuita', desc: 'Te asesoramos sin coste ni compromiso.', icon: ClipboardCheck },
    ],
    chatServicios: ['Limpieza facial', 'Depilación láser', 'Valoración (gratis)'],
    reactivacion: 'la depilación láser',
  },
  dental: {
    kicker: 'Clínica dental',
    titular: 'Tu sonrisa, en las mejores manos.',
    servicios: [
      { titulo: 'Limpieza dental', desc: 'Higiene profesional para una boca sana.', icon: Sparkles },
      { titulo: 'Ortodoncia', desc: 'Alineamos tu sonrisa a tu ritmo.', icon: Smile },
      { titulo: 'Implantes', desc: 'Recupera tus dientes con soluciones fijas.', icon: Gem },
      { titulo: 'Primera visita gratuita', desc: 'Revisamos tu caso sin coste.', icon: ClipboardCheck },
    ],
    chatServicios: ['Limpieza dental', 'Ortodoncia', 'Primera visita (gratis)'],
    reactivacion: 'la ortodoncia',
  },
  fisio: {
    kicker: 'Fisioterapia',
    titular: 'Tu cuerpo, en las mejores manos.',
    servicios: [
      { titulo: 'Fisioterapia', desc: 'Tratamos el dolor y recuperamos tu movilidad.', icon: HandHeart },
      { titulo: 'Rehabilitación', desc: 'Te acompañamos en tu recuperación paso a paso.', icon: Activity },
      { titulo: 'Masaje terapéutico', desc: 'Alivio muscular con manos expertas.', icon: Waves },
      { titulo: 'Valoración gratuita', desc: 'Evaluamos tu caso sin compromiso.', icon: ClipboardCheck },
    ],
    chatServicios: ['Sesión de fisioterapia', 'Rehabilitación', 'Valoración (gratis)'],
    reactivacion: 'la rehabilitación',
  },
}

function normalizeTipo(value) {
  const t = (value || '').toLowerCase().trim()
  return PRESETS[t] ? t : 'estetica'
}

export function getConfig() {
  const params = new URLSearchParams(window.location.search)

  const clinica = (params.get('clinica') || '').trim() || 'Tu Clínica'
  const tipo = normalizeTipo(params.get('tipo'))
  const color = params.get('color') || null // la paleta valida y aplica el default
  const ciudad = (params.get('ciudad') || '').trim() || DEFAULT_CIUDAD

  const preset = PRESETS[tipo]

  // Inicial para el logo (primera letra alfanumérica del nombre).
  const inicial = (clinica.match(/[a-zA-ZÀ-ÿ0-9]/)?.[0] || 'C').toUpperCase()

  return {
    clinica,
    tipo,
    color,
    ciudad,
    inicial,
    kicker: `${preset.kicker} · ${ciudad}`,
    titular: preset.titular,
    servicios: preset.servicios,
    chatServicios: preset.chatServicios,
    reactivacion: preset.reactivacion,
  }
}
