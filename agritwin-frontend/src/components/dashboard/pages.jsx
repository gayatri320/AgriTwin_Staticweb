import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Activity, MapPin, Droplets, Sprout, Thermometer, CloudRain, ShieldCheck, TrendingUp, TrendingDown, Users, Package, IndianRupee, Clock3, Warehouse, Snowflake, AlertTriangle, Truck, Route, Gauge, BarChart3, ShoppingCart, Award, LayoutDashboard, FilePlus, CloudSun, FileText, Settings, ClipboardList, Download } from 'lucide-react'
import { useLang } from '../../i18n/index.jsx'

const IC = { Activity, MapPin, Droplets, Sprout, Thermometer, CloudRain, ShieldCheck, TrendingUp, TrendingDown, Users, Package, IndianRupee, Clock3, Warehouse, Snowflake, AlertTriangle, Truck, Route, Gauge, BarChart3, ShoppingCart, Award, LayoutDashboard, FilePlus, CloudSun, FileText, Settings, ClipboardList }
export const Ico = ({ n, size = 18 }) => { const C = IC[n] || Activity; return <C size={size} aria-hidden="true" /> }
const badge = (v) => { const s = String(v).toLowerCase(); return ['active', 'ready', 'delivered', 'available', 'normal', 'stable', 'healthy', 'low'].includes(s) ? 'ok' : ['pending', 'in transit', 'loading', 'medium', 'watch', 'check', 'near full', 'processing'].includes(s) ? 'warn' : ['high', 'maintenance'].includes(s) ? 'bad' : '' }
const Sec = ({ children, i = 0 }) => <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.45 }}>{children}</motion.div>

function Kpis({ items }) {
  const { t } = useLang()
  return <div className="dkpis">{items.map(([l, v, s, i], k) => <Sec key={l} i={k}><div className="dkpi"><span className="dkpi__ico"><Ico n={i} size={20} /></span><small>{t(l)}</small><b>{v}</b><em>{s}</em></div></Sec>)}</div>
}
function Chart({ c }) {
  const { t } = useLang(); const ax = { tick: { fontSize: 12, fill: '#6b7a70' }, tickLine: false, axisLine: false }
  const tip = <Tooltip contentStyle={{ borderRadius: 10, border: 0, boxShadow: '0 6px 20px rgba(0,0,0,.12)' }} />
  return <div className="dcard"><h3>{t(c.title)}</h3><div className="dchart"><ResponsiveContainer>
    {c.kind === 'bar' ? <BarChart data={c.data}><CartesianGrid vertical={false} stroke="#e8efe4" /><XAxis dataKey="n" {...ax} /><YAxis {...ax} width={38} />{tip}<Bar dataKey="v" fill="#2F855A" radius={[8, 8, 0, 0]} /></BarChart>
      : <AreaChart data={c.data}><defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2F855A" stopOpacity=".35" /><stop offset="1" stopColor="#2F855A" stopOpacity="0" /></linearGradient></defs><CartesianGrid vertical={false} stroke="#e8efe4" /><XAxis dataKey="n" {...ax} /><YAxis {...ax} width={42} />{tip}<Area type="monotone" dataKey="v" stroke="#2F855A" strokeWidth={3} fill="url(#dg)" /></AreaChart>}
  </ResponsiveContainer></div></div>
}
function Cards({ title, items }) {
  const { t } = useLang()
  return <div><h3 className="dh">{t(title)}</h3><div className="dcards">{items.map((c, i) => <Sec key={c.title} i={i}><div className="dcard dcard--hover">
    <div className="dcard__top"><div><h4>{c.title}</h4><span className={`badge ${badge(c.tag) || 'ok'}`}>{c.tag}</span></div><div className="ring" style={{ '--p': c.pct }}><b>{c.pct}%</b></div></div>
    <dl>{c.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></Sec>)}</div></div>
}
function Table({ cols, rows }) {
  const { t } = useLang(); const [q, setQ] = useState('')
  const r = rows.filter((x) => x.join(' ').toLowerCase().includes(q.toLowerCase()))
  return <div className="dcard"><input className="dsearch" placeholder={t('Search') + '…'} value={q} onChange={(e) => setQ(e.target.value)} aria-label={t('Search')} />
    <div className="dtable"><table><thead><tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{r.map((x, i) => <tr key={i}>{x.map((v, j) => <td key={j}>{j === x.length - 1 && badge(v) ? <span className={`badge ${badge(v)}`}>{v}</span> : v}</td>)}</tr>)}</tbody></table>{!r.length && <p className="muted">No matches.</p>}</div></div>
}
function CropForm() {
  const { t } = useLang(); const [list, setList] = useState([['Wheat', 'HD-3086', '5', '2026-02-10'], ['Cotton', 'BT-Cotton', '4', '2026-03-01']]); const [f, setF] = useState({ crop: 'Onion', variety: '', area: '', date: '' }); const [ok, setOk] = useState(false)
  const submit = (e) => { e.preventDefault(); if (!f.variety || !f.area) return; setList([[f.crop, f.variety, f.area, f.date || 'Today'], ...list]); setF({ ...f, variety: '', area: '', date: '' }); setOk(true); setTimeout(() => setOk(false), 2500) }
  return <div className="dgrid"><form className="dcard dform" onSubmit={submit}><h3>{t('Crop Registration')}</h3>
    <label>Crop<select value={f.crop} onChange={(e) => setF({ ...f, crop: e.target.value })}>{['Onion', 'Grapes', 'Tomato', 'Wheat', 'Cotton', 'Rice'].map((c) => <option key={c}>{c}</option>)}</select></label>
    <label>Variety<input value={f.variety} onChange={(e) => setF({ ...f, variety: e.target.value })} placeholder="e.g. Nashik Red" required /></label>
    <label>Area (acres)<input type="number" min="0.1" step="0.1" value={f.area} onChange={(e) => setF({ ...f, area: e.target.value })} required /></label>
    <label>Sowing date<input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
    <button className="btn btn--green">{t('Register Crop')}</button>{ok && <p className="dok" role="status">✓ Crop added (demo – not saved to any server)</p>}</form>
    <Table cols={['Crop', 'Variety', 'Area (acres)', 'Sowing date']} rows={list} /></div>
}
const download = (name) => { const b = new Blob([`Report,${name}\nGenerated,${new Date().toISOString()}\nNote,Sample demo data only\n`], { type: 'text/csv' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${name.replace(/\W+/g, '_')}.csv`; a.click(); URL.revokeObjectURL(a.href) }
function Reports({ items }) {
  const { t } = useLang(); const [st, setSt] = useState(() => Object.fromEntries(items.map((i) => [i.n, i.s])))
  useEffect(() => { const id = setTimeout(() => setSt((p) => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, 'Ready']))), 3500); return () => clearTimeout(id) }, [])
  return <div className="dcards">{items.map((r, i) => <Sec key={r.n} i={i}><div className="dcard dcard--hover"><span className="dkpi__ico"><FileText size={20} /></span><h4>{r.n}</h4><span className={`badge ${badge(st[r.n])}`}>{t(st[r.n])}</span>
    <button className="btn btn--green btn--sm" disabled={st[r.n] !== 'Ready'} onClick={() => download(r.n)}><Download size={16} /> {st[r.n] === 'Ready' ? t('Download') : t('Processing') + '…'}</button></div></Sec>)}</div>
}
function SettingsPg() {
  const { lang, setLang, t } = useLang(); const [o, setO] = useState({ Notifications: true, 'Email alerts': false, 'Metric units': true })
  return <div className="dcard dset"><h3>{t('Settings')}</h3>{Object.entries(o).map(([k, v]) => <label key={k} className="toggle"><span>{t(k)}</span><input type="checkbox" checked={v} onChange={() => setO({ ...o, [k]: !v })} /><i /></label>)}
    <label className="dform"><span>{t('Language')}</span><select value={lang} onChange={(e) => setLang(e.target.value)}><option value="en">English</option><option value="hi">हिन्दी</option><option value="mr">मराठी</option></select></label></div>
}
const P = { A: 'M60 260 C140 230 160 170 200 140 S300 250 330 230', B: 'M330 230 C400 200 430 120 540 80', C: 'M60 260 C200 300 330 300 450 290', D: 'M450 290 C500 230 540 160 540 80', X: 'M60 260 C150 170 350 60 540 80' }
const N = [['Nashik Farm', 60, 260], ['Lasalgaon', 200, 140], ['Pimpalgaon Hub', 330, 230], ['Pune', 450, 290], ['Mumbai APMC', 540, 80]]
function MapPg({ mode }) {
  const live = mode === 'live'
  return <div className="dgrid"><div className="dcard"><svg viewBox="0 0 600 340" className="dmap" role="img" aria-label="Sample route map"><rect width="600" height="340" rx="16" fill="#eef5ea" />
    {[...Array(7)].map((_, i) => <path key={i} d={`M0 ${40 + i * 45} H600`} stroke="#dbe8d3" />)}
    {live ? <>{[P.A, P.B, P.C, P.D].map((p, i) => <path key={i} d={p} fill="none" stroke="#9db8a6" strokeWidth="3" strokeDasharray="6 6" />)}
      {[[P.A + ' ' + P.B.replace('M330 230', ''), '11s', '#2F855A'], [P.C + ' ' + P.D.replace('M450 290', ''), '14s', '#f5a524'], [P.X, '9s', '#5aa9e6']].map(([p, d, c], i) => <circle key={i} r="9" fill={c}><animateMotion dur={d} repeatCount="indefinite" path={p} /></circle>)}</>
      : <><path d={P.A + ' ' + P.B.replace('M330 230', '')} fill="none" stroke="#9db8a6" strokeWidth="4" strokeDasharray="8 8" /><path d={P.X} fill="none" stroke="#2F855A" strokeWidth="5" className="glowpath" /><circle r="8" fill="#A3D977"><animateMotion dur="5s" repeatCount="indefinite" path={P.X} /></circle></>}
    {N.map(([n, x, y]) => <g key={n}><circle cx={x} cy={y} r="10" fill="#123D2A" /><circle cx={x} cy={y} r="4" fill="#A3D977" /><text x={x + 14} y={y + 4} fontSize="13" fontWeight="700" fill="#123D2A">{n}</text></g>)}</svg><p className="muted">Sample map – not real GPS data.</p></div>
    <div className="dcard"><h3>{live ? 'Live vehicles (simulated)' : 'Route comparison'}</h3>
      {live ? [['MH15 AB 1234', 'Lasalgaon → Mumbai', 'On time'], ['MH12 GH 3456', 'Hub → Pune', 'Active'], ['MH15 CD 5678', 'Farm → Mumbai', 'Delayed']].map(([a, b, c]) => <div className="dline" key={a}><div><b>{a}</b><small>{b}</small></div><span className={`badge ${badge(c) || 'bad'}`}>{c}</span></div>)
        : [['Current route', '4h 20m', '₹6,200'], ['Optimized route', '3h 35m', '₹5,150']].map(([a, b, c], i) => <div className={`dline ${i ? 'best' : ''}`} key={a}><div><b>{a}</b><small>{b} · {c}</small></div>{i ? <span className="badge ok">-17% cost</span> : null}</div>)}</div></div>
}
export default function Page({ spec }) {
  const { t } = useLang()
  switch (spec.type) {
    case 'overview': return <div className="dstack"><Kpis items={spec.kpis} />{spec.chart && <Chart c={spec.chart} />}{spec.cards && <Cards {...spec.cards} />}</div>
    case 'cards': return <Cards title={spec.title} items={spec.items} />
    case 'table': return <Table cols={spec.cols} rows={spec.rows} />
    case 'form': return <CropForm />
    case 'map': return <MapPg mode={spec.mode} />
    case 'reports': return <Reports items={spec.items} />
    case 'settings': return <SettingsPg />
    default: return <p>{t('Demo data')}</p>
  }
}
