import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are served from our own site (installed through npm), not a third party
import '@fontsource-variable/fraunces'
import '@fontsource-variable/inter'
import './app/styles/tokens.css'
import './app/styles/global.css'
import { App } from './app/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
