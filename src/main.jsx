import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { getConfig } from './lib/config.js'
import { applyPalette } from './lib/color.js'

// Personalización por URL: leemos parámetros y aplicamos la paleta de marca
// ANTES de montar React, para que no haya parpadeo de color.
const config = getConfig()
applyPalette(config.color)
document.title = `${config.clinica} · Pide tu cita online`

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App config={config} />
  </React.StrictMode>,
)
