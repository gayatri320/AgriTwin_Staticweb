import { STATS } from '../data/demoData.js'
import CountUp from './CountUp.jsx'
import Icon from './Icon.jsx'
export default function Statistics() {
  return (
    <article className="card" aria-label="Agricultural statistics">
      <div className="card__head"><h3>Agricultural Statistics</h3><span className="tag">Demo data</span></div>
      <div className="stat-grid">{STATS.map((s) => (
        <div key={s.label} className="stat"><span className="stat__ico"><Icon name={s.icon} /></span><b><CountUp to={s.value} suffix={s.suffix} /></b><span>{s.label}</span></div>
      ))}</div>
    </article>
  )
}
