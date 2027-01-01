import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@trikern/react'
import { App } from './App'
import './index.css'

// Vite exposes the configured `base` as import.meta.env.BASE_URL.
// On GitHub Pages it is '/<repo>/' — react-router needs the matching basename
// (without the trailing slash) so deep links resolve correctly. At root it is
// '/' and the basename collapses to undefined.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <ThemeProvider defaultPreference="dark">
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
