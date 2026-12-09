import { useT } from '../i18n/index.jsx'
import { Thermometer, Droplets, CloudRain, ShieldCheck, Sun, Cloud } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { WEATHER as W } from '../data/demoData.js'
const FI = { sun: Sun, cloud: Cloud, rain: CloudRain }
export default function Weather() {
  const t = useT()
  const tiles = [[Thermometer, 'Temperature', `${W.temp}°C`], [Droplets, 'Humidity', `${W.humidity}%`], [CloudRain, 'Rainfall', `${W.rain} mm`], [ShieldCheck, 'Weather risk', W.risk]]
  return (
    <section className="section">
      <div className="container">
        <Reveal className="section__head"><h2>{t('Weather and Climate Insights')}</h2><p className="lead">{t('Simulated demonstration information for the Nashik region – not a live forecast.')}</p></Reveal>
        <div className="weather">
          <div className="wx__tiles">{tiles.map(([I, l, v]) => <div className="wx" key={l}><span className="wx__ico"><I size={22} /></span><b>{v}</b><span>{l}</span></div>)}</div>
          <div className="card wx__panel">
            <h3>Agricultural impact <span className="live"><i />Low risk</span></h3>
            <p className="muted">{W.impact}</p>
            <div className="fc">{W.forecast.map(([d, t, ic]) => { const I = FI[ic]; return <div key={d}><span>{d}</span><I size={22} /><b>{t}°</b></div> })}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
