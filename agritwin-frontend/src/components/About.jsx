import { useT } from '../i18n/index.jsx'
import { Target, Network, Layers, Activity, Database } from 'lucide-react'
import Reveal from './Reveal.jsx'
import CountUp from './CountUp.jsx'

export default function About() {
  const t = useT()
  return (
    <section id="about" className="section">
      <div className="container about">
        <Reveal>
          <h2>{t('Building a Smarter Agricultural Ecosystem')}</h2>
          <p className="lead">{t('AgriTwin creates a digital representation of the agricultural supply chain, helping visualize, analyze and optimize the movement of agricultural products from farms to storage facilities and markets.')}</p>
          <ul className="objectives">
            <li><Target size={18} /> Focused on the Nashik region of Maharashtra, India</li>
            <li><Network size={18} /> Five cooperating agents orchestrated as a multi-agent system</li>
            <li><Layers size={18} /> Planned stack: LangGraph, Python ML, FastAPI, PostgreSQL, MongoDB, Neo4j</li>
          </ul>
          <p className="muted">This website is a frontend demonstration. All figures are sample data.</p>
        </Reveal>
        <Reveal delay={0.15} className="about__visual">
          <div className="twin-art" aria-hidden="true">
            <svg viewBox="0 0 400 260"><defs><linearGradient id="ln" x1="0" x2="1"><stop offset="0" stopColor="#A3D977"/><stop offset="1" stopColor="#2F855A"/></linearGradient></defs>
              <path className="dash" d="M60 130 C130 40 190 40 200 130 S 280 220 340 130" fill="none" stroke="url(#ln)" strokeWidth="3" strokeDasharray="6 8"/>
              {[[60,130],[200,130],[340,130],[130,60],[270,200]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="16" fill="#123D2A"/><circle className="pulse" cx={x} cy={y} r="16" fill="none" stroke="#A3D977" strokeWidth="2"/></g>)}
            </svg>
            <span>Digital twin of the supply chain</span>
          </div>
          <div className="about__stats">
            <div><b><CountUp to={5} /></b><span>Intelligent Agents</span></div>
            <div><b><CountUp to={3} /></b><span>Supply Chain Stages</span></div>
            <div><b><Activity size={26} /></b><span>Real-Time Conceptual Monitoring</span></div>
            <div><b><Database size={26} /></b><span>Data-Driven Decision Support</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
