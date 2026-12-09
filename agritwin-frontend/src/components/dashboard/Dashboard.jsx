import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Bell, Leaf, LogOut, Menu, X } from 'lucide-react'
import { ROLES, NOTES } from './data.js'
import Page, { Ico } from './pages.jsx'
import { useLang } from '../../i18n/index.jsx'
import { LangMenu } from '../Navbar.jsx'

export default function Dashboard({ user, onLogout }) {
  const { t } = useLang(); const R = ROLES[user.role] || ROLES.farmer
  const [pg, setPg] = useState('overview'); const [side, setSide] = useState(false); const [bell, setBell] = useState(false)
  const item = R.menu.find((m) => m[0] === pg) || R.menu[0]
  const pick = (id) => { setPg(id); setSide(false) }
  return (
    <div className="dash">
      {side && <div className="dash__veil" onClick={() => setSide(false)} />}
      <aside className={`dside ${side ? 'open' : ''}`} aria-label="Sidebar">
        <a href="#/" className="brand brand--dark"><span className="brand__ico"><Leaf size={20} /></span>AgriTwin</a>
        <button className="dside__x" onClick={() => setSide(false)} aria-label="Close sidebar"><X size={20} /></button>
        <nav>{R.menu.map(([id, l, ic]) => <button key={id} className={pg === id ? 'on' : ''} onClick={() => pick(id)}><Ico n={ic} />{t(l)}</button>)}</nav>
        <button className="dside__out" onClick={onLogout}><LogOut size={18} />{t('Logout')}</button>
      </aside>
      <div className="dmain">
        <header className="dtop">
          <button className="dtop__burger" onClick={() => setSide(true)} aria-label="Open sidebar"><Menu /></button>
          <a href="#/" className="dtop__back" aria-label={t('Back to website')}><ArrowLeft size={18} /><span>{t('Back to website')}</span></a>
          <div className="dtop__title"><h1>{t(R.title)}</h1><small>{user.name} · {R.sub}</small></div>
          <div className="dtop__right"><span className="tag">{t('Demo data')}</span><LangMenu dark />
            <div className="bell"><button onClick={() => setBell(!bell)} aria-label={t('Notifications')} aria-expanded={bell}><Bell size={20} /><i /></button>
              <AnimatePresence>{bell && <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><li><strong>{t('Notifications')}</strong></li>{NOTES.map((n) => <li key={n}>{n}</li>)}</motion.ul>}</AnimatePresence></div>
            <span className="avatar" aria-hidden="true">{user.name[0]}</span></div>
        </header>
        <div className="dbody">
          <AnimatePresence mode="wait"><motion.div key={user.role + pg} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <h2 className="dpage">{t(item[1])}</h2><Page spec={R.pages[item[0]]} /></motion.div></AnimatePresence>
        </div>
      </div>
    </div>
  )
}
