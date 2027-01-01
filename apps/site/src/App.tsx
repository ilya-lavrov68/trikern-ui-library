import { Routes, Route } from 'react-router-dom'
import { SiteHeader } from './layout/SiteHeader'
import { DocsLayout } from './layout/DocsLayout'
import { Landing } from './pages/Landing'
import { DocsHome } from './pages/DocsHome'
import { ComponentDoc } from './pages/ComponentDoc'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <div className="site-backdrop min-h-screen">
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route element={<DocsLayout />}>
            <Route path="/docs" element={<DocsHome />} />
            <Route path="/docs/:category/:slug" element={<ComponentDoc />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
