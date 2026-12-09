import { useT } from '../i18n/index.jsx'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { AGENTS } from '../data/demoData.js'

export default function Agents() {
  const t = useT()
  const [a, setA] = useState(null)
  useEffect(() => { const k = (e) => e.key === 'Escape' && setA(null); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <section className="section section--dark">
      <div className="container">
        <Reveal className="section__head"><h2>{t('Intelligence Behind Every Decision')}</h2><p className="lead">{t('Five cooperating agents. Click a card to learn more.')}</p></Reveal>
        <div className="agents">
          {AGENTS.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.06}>
              <button className="agent" onClick={() => setA(g)}>
                <span className="agent__ico"><Icon name={g.icon} size={26} /></span>
                <strong>{t(g.name)}</strong><p>{t(g.purpose)}</p>
                <span className="status status--lime"><i />{g.status}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {a && (
          <motion.div className="modal__bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setA(null)}>
            <motion.div className="modal" role="dialog" aria-modal="true" aria-label={a.name} initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="modal__x" onClick={() => setA(null)} aria-label="Close"><X /></button>
              <span className="agent__ico"><Icon name={a.icon} size={26} /></span>
              <h3>{t(a.name)}</h3><p>{a.detail}</p><p className="muted">Sample status: {a.status}</p>
              <button className="btn btn--green" onClick={() => setA(null)} autoFocus>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
