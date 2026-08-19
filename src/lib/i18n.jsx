import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react'
import { LANGS, normalizeLang, getContent, getTitle } from './translations.js'

// ===========================================================================
//  i18n — contexto de idioma (ES / EN / CA).
//  Mantiene el idioma activo, expone el contenido traducido `t` ya resuelto
//  (con clínica/ciudad/sector interpolados) y persiste la elección.
// ===========================================================================

const LS_KEY = 'clinica-demo:lang'
const LangContext = createContext(null)

function initialLang(config) {
  // Prioridad: parámetro de URL > localStorage > español.
  let stored = null
  try {
    stored = localStorage.getItem(LS_KEY)
  } catch {
    /* localStorage puede fallar (modo privado); no pasa nada */
  }
  return normalizeLang(config.initialLang || stored || 'es')
}

export function LanguageProvider({ config, children }) {
  const [lang, setLangState] = useState(() => initialLang(config))

  const setLang = useCallback((next) => {
    const code = normalizeLang(next)
    setLangState(code)
    try {
      localStorage.setItem(LS_KEY, code)
    } catch {
      /* noop */
    }
  }, [])

  // Contenido traducido, memorizado por idioma (config no cambia en runtime).
  const t = useMemo(
    () => getContent(lang, { tipo: config.tipo, ciudad: config.ciudad, clinica: config.clinica }),
    [lang, config.tipo, config.ciudad, config.clinica],
  )

  // Refleja el idioma en <html lang> y en el título de la pestaña.
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = getTitle(lang, config.clinica)
  }, [lang, config.clinica])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      langs: LANGS,
      t,
      clinica: config.clinica,
      ciudad: config.ciudad,
      inicial: config.inicial,
      tipo: config.tipo,
    }),
    [lang, setLang, t, config.clinica, config.ciudad, config.inicial, config.tipo],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang debe usarse dentro de LanguageProvider')
  return ctx
}
