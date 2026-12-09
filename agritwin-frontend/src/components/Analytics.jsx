import { useT } from '../i18n/index.jsx'
import { useMemo, useState } from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Reveal from './Reveal.jsx'
import { getAnalytics } from '../data/demoData.js'

const COL = { Onion: '#123D2A', Grapes: '#2F855A', Tomato: '#A3D977' }
const Tip = ({ active, payload, label, unit = '' }) => active && payload?.length ? (
  <div className="tip"><b>{label}</b>{payload.map((p) => <div key={p.name}><i style={{ background: p.color || p.payload.fill }} />{p.name}: {p.value}{unit}</div>)}</div>) : null
const Box = ({ title, children }) => <div className="chart card"><div className="card__head"><h3>{title}</h3><span className="tag">Sample data</span></div><div className="chart__area">{children}</div></div>

export default function Analytics() {
  const t = useT()
  const [range, setRange] = useState(7); const d = useMemo(() => getAnalytics(range), [range])
  const ax = { tick: { fontSize: 12, fill: '#6b7a70' }, tickLine: false, axisLine: false }
  return (
    <section id="analytics" className="section section--tint">
      <div className="container">
        <Reveal className="section__head"><h2>{t('Analytics Dashboard')}</h2><p className="lead">{t('Interactive charts built on sample data. Change the period to update them.')}</p>
          <div className="filters" role="group" aria-label="Time range">{[7, 30, 90].map((r) => <button key={r} className={r === range ? 'on' : ''} onClick={() => setRange(r)} aria-pressed={r === range}>{r} Days</button>)}</div></Reveal>
        <div className="charts">
          <Box title="Crop health trend (%)"><ResponsiveContainer><AreaChart data={d.health}><CartesianGrid vertical={false} stroke="#e4eadf" /><XAxis dataKey="t" {...ax} /><YAxis domain={[60, 100]} {...ax} width={34} /><Tooltip content={<Tip unit="%" />} /><Legend />
            {Object.keys(COL).map((k) => <Area key={k} type="monotone" dataKey={k} stroke={COL[k]} fill={COL[k]} fillOpacity={0.12} strokeWidth={2.5} animationDuration={900} />)}</AreaChart></ResponsiveContainer></Box>
          <Box title="Market prices (₹/quintal)"><ResponsiveContainer><LineChart data={d.price}><CartesianGrid vertical={false} stroke="#e4eadf" /><XAxis dataKey="t" {...ax} /><YAxis {...ax} width={42} /><Tooltip content={<Tip unit=" ₹" />} /><Legend />
            {Object.keys(COL).map((k) => <Line key={k} type="monotone" dataKey={k} stroke={COL[k]} strokeWidth={2.5} dot={false} animationDuration={900} />)}</LineChart></ResponsiveContainer></Box>
          <Box title="Storage utilization"><ResponsiveContainer><PieChart><Pie data={d.storage} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={3} animationDuration={900}><Cell fill="#2F855A" /><Cell fill="#dbe8d3" /></Pie><Tooltip content={<Tip unit="%" />} /><Legend />
            <text x="50%" y="48%" textAnchor="middle" className="donut">{d.storage[0].value}%</text></PieChart></ResponsiveContainer></Box>
          <Box title="Logistics efficiency (%)"><ResponsiveContainer><BarChart data={d.logistics}><CartesianGrid vertical={false} stroke="#e4eadf" /><XAxis dataKey="r" {...ax} /><YAxis domain={[60, 100]} {...ax} width={34} /><Tooltip content={<Tip unit="%" />} cursor={{ fill: 'rgba(47,133,90,.08)' }} /><Legend />
            <Bar dataKey="v" name="Efficiency" fill="#2F855A" radius={[8, 8, 0, 0]} animationDuration={900} /></BarChart></ResponsiveContainer></Box>
        </div>
      </div>
    </section>
  )
}
