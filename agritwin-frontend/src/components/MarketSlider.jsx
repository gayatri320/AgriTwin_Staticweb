import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { MARKET_CARDS } from '../data/demoData.js'

export default function MarketSlider() {
  const [i, setI] = useState(0); const n = MARKET_CARDS.length; const c = MARKET_CARDS[i]
  return (
    <article className="card" aria-label="Market and logistics slider">
      <div className="card__head"><h3>Market &amp; Logistics</h3><span className="tag">Sample data</span></div>
      <AnimatePresence mode="wait">
        <motion.div key={c.title} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
          <p className="muted">{c.title}</p><p className="big">{c.value}</p><p className="muted">{c.note}</p>
          <div className="spark"><ResponsiveContainer width="100%" height="100%"><AreaChart data={c.data.map((v, k) => ({ k, v }))}><defs><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2F855A" stopOpacity=".4" /><stop offset="1" stopColor="#2F855A" stopOpacity="0" /></linearGradient></defs><Area type="monotone" dataKey="v" stroke="#2F855A" strokeWidth={2.5} fill="url(#sp)" /></AreaChart></ResponsiveContainer></div>
        </motion.div>
      </AnimatePresence>
      <div className="slider-nav"><button onClick={() => setI((i - 1 + n) % n)} aria-label="Previous card"><ChevronLeft /></button><span className="muted">{i + 1} / {n}</span><button onClick={() => setI((i + 1) % n)} aria-label="Next card"><ChevronRight /></button></div>
    </article>
  )
}
