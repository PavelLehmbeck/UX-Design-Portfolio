import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { TransitionProvider } from './components/TransitionProvider'
import Portfolio from './pages/Portfolio'
import CookieThesis from './pages/CookieThesis'
import Trustable from './pages/Trustable'
import Designflows from './pages/Designflows'
import OtherProjects from './pages/OtherProjects'
import CV from './pages/CV'
import Builder from './pages/Builder'

// Spline's runtime is large, so only load it when /room is actually visited
const RoomScene = lazy(() => import('./pages/RoomScene'))

export default function App() {
  return (
    <TransitionProvider>
      <Routes>
        {/* The portfolio builder is the front page; the original one-pager lives on at /old. */}
        <Route path="/" element={<Builder />} />
        <Route path="/old" element={<Portfolio />} />
        <Route path="/project/cookie-thesis" element={<CookieThesis />} />
        <Route path="/project/trustable" element={<Trustable />} />
        <Route path="/project/designflows" element={<Designflows />} />
        <Route path="/project/other-projects" element={<OtherProjects />} />
        <Route path="/cv" element={<CV />} />
        {/* Kept so earlier shared links (/build?s=...) still work. */}
        <Route path="/build" element={<Builder />} />
        <Route path="/room" element={<Suspense fallback={null}><RoomScene /></Suspense>} />
      </Routes>
    </TransitionProvider>
  )
}
