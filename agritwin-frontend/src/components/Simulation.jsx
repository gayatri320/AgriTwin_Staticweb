import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, BarChart3, RotateCcw, CheckCircle2 } from 'lucide-react'

const STEPS = ['Reading farm and harvest data', 'Checking storage capacity', 'Evaluating transport routes', 'Comparing market prices', 'Preparing recommendation']
const REC = ['Dispatch via Cold Chain route to Mumbai mandi within 48 hours.', 'Hold 30% of stock in storage for 5 days, sell the rest now.', 'Reroute through Rail corridor to cut transit cost.']
export default function Simulation() {
  const [state, setState] = useState('idle'); const [step, setStep] = useState(0); const [res, setRes] = useState(null); const timer = useRef()
  useEffect(() => () => clearInterval(timer.current), [])
  const run = () => {
    setState('running'); setStep(0); let s = 0
    timer.current = setInterval(() => {
      s++; setStep(s)
      if (s >= STEPS.length) { clearInterval(timer.current); setRes({ eff: 82 + Math.floor(Math.random() * 13), spoil: 3 + Math.floor(Math.random() * 8), rec: REC[Math.floor(Math.random() * REC.length)] }); setState('done') }
    }, 750)
  }
  const reset = () => { clearInterval(timer.current); setState('idle'); setRes(null) }
  return (
    <article className="card card--dark" aria-label="Simulation and analytics actions">
      <div className="card__head"><h3>Take Action</h3><span className="tag tag--lime">Simulated</span></div>
      <AnimatePresence mode="wait">
        {state === 'idle' && <motion.div key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <p>Run a sample simulation of the farm-to-market chain, or jump into the analytics dashboard.</p>
          <div className="action-btns">
            <button className="btn btn--lime" onClick={run}><Play size={18} /> Run Supply Chain Simulation</button>
            <button className="btn btn--ghost" onClick={() => document.getElementById('analytics')?.scrollIntoView({ behavior: 'smooth' })}><BarChart3 size={18} /> Explore Analytics</button>
          </div></motion.div>}
        {state === 'running' && <motion.div key="r" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-live="polite">
          <div className="spinner" /><ul className="steps">{STEPS.map((t, j) => <li key={t} className={j < step ? 'done' : j === step ? 'now' : ''}>{j < step ? <CheckCircle2 size={16} /> : <i />}{t}</li>)}</ul></motion.div>}
        {state === 'done' && res && <motion.div key="d" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <div className="res"><div><b>{res.eff}%</b><span>Route efficiency</span></div><div><b>{res.spoil}%</b><span>Est. spoilage risk</span></div></div>
          <p className="rec"><strong>Recommendation:</strong> {res.rec}</p>
          <p className="muted muted--light">Sample result generated in your browser.</p>
          <div className="action-btns"><button className="btn btn--lime" onClick={run}><RotateCcw size={16} /> Run again</button><button className="btn btn--ghost" onClick={reset}>Reset</button></div></motion.div>}
      </AnimatePresence>
    </article>
  )
}
