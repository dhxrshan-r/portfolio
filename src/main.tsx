import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/globals.css'

const canonical = document.createElement('link')
canonical.rel = 'canonical'
canonical.href = window.location.origin + window.location.pathname
document.head.append(canonical)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
