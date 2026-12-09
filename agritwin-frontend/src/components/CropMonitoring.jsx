import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CROPS } from '../data/demoData.js'

const Bar = ({ label, v }) => (
  <div className="bar"><div className="bar__top"><span>{label}</span><b>{v}%</b></div>
    <div className="bar__track"><motion.i initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.8 }} /></div></div>
)
export default function CropMonitoring() {
  const [k, setK] = useState(0); const c = CROPS[k]; const n = CROPS.length
  return (
    <article className="card" aria-label="Crop monitoring">
      <div className="card__head"><h3>Crop Monitoring</h3><span className="tag">Sample data</span></div>
      <div className="tabs" role="tablist">{CROPS.map((x, j) => <button key={x.name} role="tab" aria-selected={j === k} className={j === k ? 'on' : ''} onClick={() => setK(j)}>{x.name}</button>)}</div>
      <AnimatePresence mode="wait">
        <motion.div key={c.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
          <h4 className="crop__name">{c.name}</h4>
          <Bar label="Crop health" v={c.health} />
          <Bar label="Harvest readiness" v={c.ready} />
          <p className="crop__risk">Risk level <span className={`risk risk--${c.risk.toLowerCase()}`}>{c.risk}</span></p>
          <p className="muted">{c.insight}</p>
        </motion.div>
      </AnimatePresence>
      <div className="slider-nav"><button onClick={() => setK((k - 1 + n) % n)} aria-label="Previous crop"><ChevronLeft /></button><button onClick={() => setK((k + 1) % n)} aria-label="Next crop"><ChevronRight /></button></div>
    </article>
  )
}
