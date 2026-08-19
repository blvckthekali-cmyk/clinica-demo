import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { getConfig } from './lib/config.js'
import { applyPalette } from './lib/color.js'
import { LanguageProvider } from './lib/i18n.jsx'
import { normalizeLang, getTitle } from './lib/translations.js'

// Personalización por URL: leemos parámetros y aplicamos la paleta de marca
// ANTES de montar React, para que no haya parpadeo de color.
const config = getConfig()
applyPalette(config.color)
// Título inicial (el provider lo ajusta al idioma real —incluido localStorage— al montar).
document.title = getTitle(normalizeLang(config.initialLang), config.clinica)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider config={config}>
      <App />
    </LanguageProvider>
  </React.StrictMode>,
)
