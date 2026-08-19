// ===========================================================================
//  Configuración por URL (independiente del idioma)
//  La web se personaliza con estos parámetros:
//    ?clinica=  -> nombre de la clínica (logo, hero, chat, footer)
//    ?tipo=     -> estetica (def.) | dental | fisio  (servicios + copy)
//    ?color=    -> color de marca en hex (recolorea toda la web)
//    ?ciudad=   -> ciudad (sustituye "tu ciudad" en todo el sitio)
//    ?lang=     -> idioma inicial: es (def.) | en | ca  (alias ?idioma=)
//  El TEXTO traducido vive en ./translations.js; aquí solo se leen params.
//  URLSearchParams ya decodifica %20 y %23 automáticamente.
// ===========================================================================

const DEFAULT_CIUDAD = 'tu ciudad'
const TIPOS = ['estetica', 'dental', 'fisio']

function normalizeTipo(value) {
  const t = (value || '').toLowerCase().trim()
  return TIPOS.includes(t) ? t : 'estetica'
}

export function getConfig() {
  const params = new URLSearchParams(window.location.search)

  const clinica = (params.get('clinica') || '').trim() || 'Tu Clínica'
  const tipo = normalizeTipo(params.get('tipo'))
  const color = params.get('color') || null // la paleta valida y aplica el default
  const ciudad = (params.get('ciudad') || '').trim() || DEFAULT_CIUDAD
  const initialLang = params.get('lang') || params.get('idioma') || null

  // Inicial para el logo (primera letra alfanumérica del nombre).
  const inicial = (clinica.match(/[a-zA-ZÀ-ÿ0-9]/)?.[0] || 'C').toUpperCase()

  return { clinica, tipo, color, ciudad, inicial, initialLang }
}
