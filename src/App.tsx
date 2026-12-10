import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { BrowserRouter, HashRouter, MemoryRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { OnboardingProvider } from './data/OnboardingProvider'
import { Article } from './screens/Article'
import { BrandGuide } from './screens/BrandGuide'
import { Call } from './screens/Call'
import { Chat } from './screens/Chat'
import { Communities } from './screens/Communities'
import { Community } from './screens/Community'
import { Confirm } from './screens/Confirm'
import { EventDetail } from './screens/EventDetail'
import { Events } from './screens/Events'
import { Forum } from './screens/Forum'
import { Mentors } from './screens/Mentors'
import { Region } from './screens/Region'
import { Role } from './screens/Role'
import { Schedule } from './screens/Schedule'
import { School } from './screens/School'
import { Welcome } from './screens/Welcome'
import './components/Screen.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

/**
 * Which router the build uses (VITE_ROUTER):
 * - default: real URLs (/events), for the dev server or a host with an SPA fallback.
 * - hash: URLs after a # (/#/events), for GitHub Pages, which has no fallback.
 * - memory: no URLs, for the claude.ai prototype's sandboxed frame; #brand opens the brand guide.
 */
function Router({ children }: { children: ReactNode }) {
  if (import.meta.env.VITE_ROUTER === 'hash') {
    return <HashRouter>{children}</HashRouter>
  }
  if (import.meta.env.VITE_ROUTER === 'memory') {
    return <MemoryRouter initialEntries={[window.location.hash === '#brand' ? '/brand' : '/']}>{children}</MemoryRouter>
  }
  return <BrowserRouter>{children}</BrowserRouter>
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <OnboardingProvider>
        <Routes>
          <Route path="/brand" element={<BrandGuide />} />
          <Route
            path="*"
            element={
              <div className="app-frame">
                <Routes>
                  {/* Onboarding */}
                  <Route index element={<Welcome />} />
                  <Route path="onboarding/role" element={<Role />} />
                  <Route path="onboarding/school" element={<School />} />
                  <Route path="onboarding/region" element={<Region />} />
                  <Route path="onboarding/confirm" element={<Confirm />} />
                  <Route path="mentors" element={<Mentors />} />
                  {/* Learn and belong */}
                  <Route path="forum" element={<Forum />} />
                  <Route path="forum/:id" element={<Article />} />
                  <Route path="events" element={<Events />} />
                  <Route path="events/:id" element={<EventDetail />} />
                  <Route path="communities" element={<Communities />} />
                  <Route path="communities/:id" element={<Community />} />
                  {/* Talk to a mentor */}
                  <Route path="chat" element={<Chat />} />
                  <Route path="schedule" element={<Schedule />} />
                  <Route path="call" element={<Call />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
            }
          />
        </Routes>
      </OnboardingProvider>
    </Router>
  )
}
