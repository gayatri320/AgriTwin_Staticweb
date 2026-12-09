import { useT } from '../i18n/index.jsx'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { STAGES } from '../data/demoData.js'

export default function SupplyChain() {
  const t = useT()
  const [open, setOpen] = useState(null)
  return (
    <section id="twin" className="section">
      <div className="container">
        <Reveal className="section__head"><h2>{t('Visualizing the Agricultural Supply Chain')}</h2><p className="lead">{t('Select a stage to see what its agent looks at. Status labels are demonstration values.')}</p></Reveal>
        <div className="chain">
          {STAGES.map((s, i) => (
            <div className="chain__item" key={s.name}>
              <button className={`stage ${open === i ? 'on' : ''}`} onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                <span className="stage__ico"><Icon name={s.icon} size={28} /></span>
                <strong>{s.name}</strong><p>{s.desc}</p>
                <span className="status"><i />{s.status}</span>
                <AnimatePresence>{open === i && <motion.span className="stage__more" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{s.more}</motion.span>}</AnimatePresence>
              </button>
              {i < STAGES.length - 1 && <div className="link" aria-hidden="true"><svg viewBox="0 0 100 10" preserveAspectRatio="none"><line x1="0" y1="5" x2="100" y2="5" /></svg><i /></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
