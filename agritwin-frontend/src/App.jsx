import { useEffect, useState } from 'react'
import { LangProvider } from './i18n/index.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import { Numbers, Challenges, WhyAgriTwin, Orbit } from './components/Cinematic.jsx'
import About from './components/About.jsx'
import FeatureCards from './components/FeatureCards.jsx'
import SupplyChain from './components/SupplyChain.jsx'
import Agents from './components/Agents.jsx'
import Analytics from './components/Analytics.jsx'
import Weather from './components/Weather.jsx'
import Footer from './components/Footer.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Auth from './components/Auth.jsx'
import Dashboard from './components/dashboard/Dashboard.jsx'

const parse = () => { const h = window.location.hash; return h.startsWith('#/login') ? 'login' : h.startsWith('#/signup') ? 'signup' : h.startsWith('#/dashboard') ? 'dashboard' : 'site' }
const load = () => { try { return JSON.parse(localStorage.getItem('agritwin_user')) } catch { return null } }

export default function App() {
  const [route, setRoute] = useState(parse); const [user, setUser] = useState(load)
  useEffect(() => { const f = () => setRoute(parse()); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [route])
  const onAuth = (u) => { setUser(u); try { localStorage.setItem('agritwin_user', JSON.stringify(u)) } catch {} window.location.hash = '#/dashboard' }
  const logout = () => { setUser(null); try { localStorage.removeItem('agritwin_user') } catch {} window.location.hash = '#/' }
  return (
    <LangProvider>
      {route === 'login' || route === 'signup' ? <Auth mode={route} onAuth={onAuth} />
        : route === 'dashboard' ? (user ? <Dashboard user={user} onLogout={logout} /> : <Auth mode="login" onAuth={onAuth} />)
        : <>
          <ScrollProgress />
          <a href="#about" className="skip">Skip to content</a>
          <Navbar user={user} />
          <main>
            <Hero /><Numbers /><Challenges /><WhyAgriTwin /><Orbit />
            <About /><FeatureCards /><SupplyChain /><Agents /><Analytics /><Weather />
          </main>
          <Footer />
        </>}
    </LangProvider>
  )
}
