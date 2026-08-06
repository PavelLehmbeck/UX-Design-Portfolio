import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { TransitionProvider } from './components/TransitionProvider'
import Portfolio from './pages/Portfolio'
import CookieThesis from './pages/CookieThesis'
import Trustable from './pages/Trustable'
import Designflows from './pages/Designflows'
import MinorProjects from './pages/MinorProjects'
import CV from './pages/CV'

// Spline's runtime is large, so only load it when /room is actually visited
const RoomScene = lazy(() => import('./pages/RoomScene'))

export default function App() {
  return (
    <TransitionProvider>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/project/cookie-thesis" element={<CookieThesis />} />
        <Route path="/project/trustable" element={<Trustable />} />
        <Route path="/project/designflows" element={<Designflows />} />
        <Route path="/project/minor-projects" element={<MinorProjects />} />
        <Route path="/cv" element={<CV />} />
        <Route path="/room" element={<Suspense fallback={null}><RoomScene /></Suspense>} />
      </Routes>
    </TransitionProvider>
  )
}
