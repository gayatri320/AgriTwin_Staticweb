import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Leaf, Menu, X, Globe } from 'lucide-react'
import { NAV } from '../data/demoData.js'
import { LANGS, useLang } from '../i18n/index.jsx'

export function LangMenu({ dark }) {
  const { lang, setLang } = useLang(); const [o, setO] = useState(false); const r = useRef(null)
  useEffect(() => { const c = (e) => r.current && !r.current.contains(e.target) && setO(false); document.addEventListener('mousedown', c); return () => document.removeEventListener('mousedown', c) }, [])
  return (
    <div className={`lang ${dark ? 'lang--dark' : ''}`} ref={r}>
      <button onClick={() => setO(!o)} aria-haspopup="listbox" aria-expanded={o} aria-label="Language"><Globe size={16} />{LANGS.find((l) => l[0] === lang)[2]}</button>
      <AnimatePresence>{o && <motion.ul role="listbox" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
        {LANGS.map(([c, n]) => <li key={c}><button role="option" aria-selected={c === lang} className={c === lang ? 'on' : ''} onClick={() => { setLang(c); setO(false) }}>{n}</button></li>)}
      </motion.ul>}</AnimatePresence>
    </div>
  )
}

export default function Navbar({ user }) {
  const { t } = useLang(); const [scrolled, setScrolled] = useState(false); const [open, setOpen] = useState(false); const [active, setActive] = useState('home')
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(([id]) => { const el = document.getElementById(id); el && obs.observe(el) }); return () => obs.disconnect()
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' } }, [open])
  const go = (e, id) => { e.preventDefault(); setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  const Auth = ({ cls = '' }) => user
    ? <a href="#/dashboard" className={`btn btn--lime ${cls}`}>{t('Dashboard')}</a>
    : <><a href="#/login" className={`navlogin ${cls}`}>{t('Login')}</a><a href="#/signup" className={`btn btn--lime ${cls}`}>{t('Sign Up')}</a></>
  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="nav__in container">
        <a href="#home" className="brand" onClick={(e) => go(e, 'home')} aria-label="AgriTwin home"><span className="brand__ico"><Leaf size={20} /></span>AgriTwin</a>
        <nav className="nav__links" aria-label="Primary">{NAV.map(([id, l]) => <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} onClick={(e) => go(e, id)}>{t(l)}</a>)}</nav>
        <div className="nav__right"><LangMenu /><span className="nav__auth"><Auth /></span>
          <button className="nav__burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
      </div>
      <AnimatePresence>{open && <>
        <motion.div className="drawer__bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
        <motion.aside className="drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }} aria-label="Mobile menu">
          {NAV.map(([id, l], i) => <motion.a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} onClick={(e) => go(e, id)} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>{t(l)}</motion.a>)}
          <div className="drawer__auth"><Auth /></div>
        </motion.aside></>}</AnimatePresence>
    </header>
  )
}
