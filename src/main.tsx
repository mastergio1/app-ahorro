import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { ACENTO, NOMBRE_APP } from './config'
import { DemoProvider } from './state/DemoContext'

// El color de acento se define en src/config.ts y se aplica como variables CSS.
for (const [shade, hex] of Object.entries(ACENTO)) {
  document.documentElement.style.setProperty(`--color-accent-${shade}`, hex)
}
document.title = `${NOMBRE_APP} · Prototipo de demostración`

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DemoProvider>
      <App />
    </DemoProvider>
  </StrictMode>,
)
