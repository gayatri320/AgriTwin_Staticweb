import { useT } from '../i18n/index.jsx'
import { Layers, Cpu, Network } from 'lucide-react'
import Reveal from './Reveal.jsx'
import ImageCarousel from './ImageCarousel.jsx'
import CropMonitoring from './CropMonitoring.jsx'
import Statistics from './Statistics.jsx'
import Simulation from './Simulation.jsx'
import MarketSlider from './MarketSlider.jsx'

function Overview() {
  const items = [[Layers, 'Supply chain optimization', 'Connects farms, storage, transport and markets to reduce waste and delay.'], [Network, 'Digital twin concept', 'A virtual model of the chain that can be explored and simulated safely.'], [Cpu, 'AI-based decision support', 'Five agents suggest when to harvest, store, move or sell.']]
  return (
    <article className="card" aria-label="AgriTwin overview">
      <div className="card__head"><h3>AgriTwin Overview</h3></div>
      <p className="muted">AgriTwin helps decision makers in the Nashik region see the whole agricultural chain in one place.</p>
      <ul className="ov">{items.map(([I, t, d]) => <li key={t}><span><I size={20} /></span><div><strong>{t}</strong><p>{d}</p></div></li>)}</ul>
    </article>
  )
}
export default function FeatureCards() {
  const t = useT()
  return (
    <section id="features" className="section section--tint">
      <div className="container">
        <Reveal className="section__head"><h2>{t('Everything in One Platform')}</h2><p className="lead">{t('Six interactive views of the AgriTwin concept, all running on sample data.')}</p></Reveal>
        <div className="six">
          <Reveal className="six__a"><ImageCarousel /></Reveal>
          <Reveal className="six__b" delay={0.05}><Overview /></Reveal>
          <Reveal className="six__c" delay={0.1}><CropMonitoring /></Reveal>
          <Reveal className="six__d" delay={0.05}><Statistics /></Reveal>
          <Reveal className="six__e" delay={0.1}><Simulation /></Reveal>
          <Reveal className="six__f" delay={0.15}><MarketSlider /></Reveal>
        </div>
      </div>
    </section>
  )
}
