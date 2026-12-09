import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Users, Building2, Warehouse, Truck, ShoppingBag, Globe, CloudRain, PackageX, LineChart, Clock3, Snowflake, Check } from 'lucide-react'
import { useT } from '../i18n/index.jsx'
import { AGENTS } from '../data/demoData.js'
import Icon from './Icon.jsx'
import CountUp from './CountUp.jsx'

function BgVideo({ start = 0 }) {
  const ref = useRef(null); const [bad, setBad] = useState(false)
  useEffect(() => {
    const v = ref.current; if (!v) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.1 })
    io.observe(v); return () => io.disconnect()
  }, [bad])
  if (bad) return null
  return <video ref={ref} className="cine__video" muted loop playsInline preload="metadata" aria-hidden="true" onError={() => setBad(true)}
    onLoadedMetadata={(e) => { try { e.currentTarget.currentTime = start } catch {} }}><source src="/assets/agritwin-background.mp4" type="video/mp4" /></video>
}

function Cine({ id, start, children, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`) }
  return (
    <section id={id} ref={ref} className={`cine ${className}`} onMouseMove={move}>
      <motion.div className="cine__bg" style={{ y }}><BgVideo start={start} /></motion.div>
      <div className="cine__shade" /><div className="cine__grid" /><div className="cine__spot" />
      <div className="container cine__in">{children}</div>
    </section>
  )
}
const Head = ({ title, sub }) => (
  <motion.div className="cine__head" initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }}>
    <h2>{title}</h2><p>{sub}</p></motion.div>
)

const NUMS = [[Users, 97000, '+', 'Farmers'], [Building2, 6460, '+', 'FPOs'], [Warehouse, 2431, '+', 'Warehouses'], [Truck, 11280, '+', 'Transporters'], [ShoppingBag, 18400, '+', 'Buyers'], [Globe, 368, '+', 'Markets Connected']]
export function Numbers() {
  const t = useT()
  return (
    <Cine id="numbers" start={8}>
      <Head title={t('AgriTwin by the Numbers')} sub={t('Growing together with the agricultural community')} />
      <div className="nums">{NUMS.map(([I, n, s, l], i) => (
        <motion.div key={l} className="num" initial={{ opacity: 0, y: 50, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -8 }}>
          <span className="num__ico"><I size={26} /></span><b><CountUp to={n} suffix={s} /></b><span>{t(l)}</span></motion.div>))}</div>
      <p className="cine__note">{t('Sample figures for demonstration')}</p>
    </Cine>
  )
}

const CH = [[CloudRain, 'Weather Uncertainty', 'Climate Risk Agent warns of heat, rain and humidity risks before they hit crops.'], [PackageX, 'Post-Harvest Losses', 'Harvest Agent times harvesting so produce reaches storage at peak quality.'], [LineChart, 'Price Volatility', 'Market Agent tracks mandi prices and suggests when to sell or store.'], [Clock3, 'Transport Delays', 'Logistics Agent picks faster, cheaper routes for every load.'], [Snowflake, 'Storage Spoilage', 'Storage Agent watches temperature and humidity and flags spoilage early.']]
export function Challenges() {
  const t = useT(); const [a, setA] = useState(0); const [hold, setHold] = useState(false)
  useEffect(() => { if (hold) return; const id = setInterval(() => setA((p) => (p + 1) % CH.length), 4200); return () => clearInterval(id) }, [hold])
  const [AI, title, sol] = CH[a]
  return (
    <Cine id="challenges" start={40}>
      <Head title={t('Challenges in Agriculture')} sub={t('Every problem has an AI-powered solution')} />
      <div className="chal" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        <div className="chal__list">{CH.map(([I, n], i) => (
          <motion.button key={n} className={`chal__it ${i === a ? 'on' : ''}`} onClick={() => setA(i)} onMouseEnter={() => setA(i)} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <span className="chal__ico"><I size={20} /></span><span className="chal__n">{t(n)}</span><span className="chal__badge">{t('AI Solved')}</span>
            {i === a && !hold && <i className="chal__prog" />}</motion.button>))}</div>
        <div className="chal__panel">
          <AnimatePresence mode="wait">
            <motion.div key={a} initial={{ opacity: 0, y: 20, rotateX: -12 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
              <div className="chal__scan"><AI size={44} /></div>
              <span className="chal__tick"><Check size={16} /> {t('AI Solved')}</span>
              <h3>{t(title)}</h3><p>{t(sol)}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Cine>
  )
}

const WHY = [['Post-harvest loss', 30, 8, '30%', '8%'], ['Decision time', 85, 12, 'Days', 'Minutes'], ['Price realisation', 62, 88, '62%', '88%'], ['Route efficiency', 58, 87, '58%', '87%']]
export function WhyAgriTwin() {
  const t = useT()
  return (
    <Cine id="why" start={90}>
      <Head title={t('Why AgriTwin?')} sub={t('See the difference intelligent farming makes')} />
      <div className="why">
        <div className="why__key"><span><i className="trad" />{t('Traditional')}</span><span><i className="agri" />{t('With AgriTwin')}</span></div>
        {WHY.map(([l, a, b, la, lb], i) => (
          <motion.div key={l} className="why__row" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
            <strong>{t(l)}</strong>
            <div className="why__bar"><motion.i className="trad" initial={{ width: 0 }} whileInView={{ width: `${a}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3 }} /><span>{t(la)}</span></div>
            <div className="why__bar"><motion.i className="agri" initial={{ width: 0 }} whileInView={{ width: `${b}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.5 }} /><span>{t(lb)}</span></div>
          </motion.div>))}
      </div>
      <p className="cine__note">{t('Illustrative figures')}</p>
    </Cine>
  )
}

const COL = ['#A3D977', '#f5a524', '#ef6f6c', '#5aa9e6', '#b58cf0']
const RINGS = [{ cls: 'r1', items: [0, 1], d: 34 }, { cls: 'r2', items: [2, 3, 4], d: 50 }]
export function Orbit() {
  const t = useT(); const [s, setS] = useState(0); const g = AGENTS[s]
  return (
    <Cine id="orbit" start={140}>
      <Head title={t('Meet the Agents')} sub={t('Five agents, one connected supply chain. Select a planet.')} />
      <div className="orbit-wrap">
        <div className="orbit">
          <div className="sun"><span /></div>
          {RINGS.map((r) => (
            <div key={r.cls} className={`ring ${r.cls}`} style={{ '--d': `${r.d}s` }}>
              {r.items.map((ix, k) => { const a = (360 / r.items.length) * k + (r.cls === 'r2' ? 30 : 0); return (
                <div className="arm" key={ix} style={{ '--a': `${a}deg` }}>
                  <button className={`planet ${ix === s ? 'on' : ''}`} style={{ '--c': COL[ix], '--a': `${a}deg` }} onClick={() => setS(ix)} aria-label={AGENTS[ix].name}><Icon name={AGENTS[ix].icon} size={20} /></button>
                </div>) })}
            </div>))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={s} className="agent-info" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }}>
            <span className="agent-info__dot" style={{ background: COL[s] }} />
            <h3>{t(g.name)}</h3><p>{t(g.purpose)}</p><p className="agent-info__d">{g.detail}</p><span className="status status--lime"><i />{g.status}</span>
            <div className="agent-info__tabs">{AGENTS.map((x, i) => <button key={x.name} className={i === s ? 'on' : ''} style={{ '--c': COL[i] }} onClick={() => setS(i)}>{t(x.name)}</button>)}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Cine>
  )
}
