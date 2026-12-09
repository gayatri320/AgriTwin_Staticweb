import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useT } from '../i18n/index.jsx'

const CARDS = [['Crop Health', '85%', 'l1'], ['Weather Risk', 'Low', 'l2'], ['Supply Chain', 'Optimized', 'r1'], ['Market Trend', '+12.5%', 'r2']]
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Hero() {
  const t = useT(); const [failed, setFailed] = useState(false)
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        {!failed && <video className="hero__video" autoPlay muted loop playsInline preload="metadata" onError={() => setFailed(true)}><source src="/assets/agritwin-background.mp4" type="video/mp4" /></video>}
        <div className="hero__overlay" />
      </div>
      {CARDS.map(([k, v, pos], i) => (
        <motion.div key={k} className={`hero__card hero__card--${pos}`} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + i * 0.15 }}>
          <div className="float" style={{ animationDelay: `${i * 0.7}s` }}><small>{t(k)}</small><strong>{t(v)}</strong><em>{t('Demo value')}</em></div>
        </motion.div>
      ))}
      <div className="container hero__in">
        <motion.p className="hero__tags" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}><span>{t('AI-POWERED')}</span><span>{t('MULTI-AGENT INTELLIGENCE')}</span><span>{t('SMART AGRICULTURE')}</span></motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>{t('Transforming Agriculture Through Intelligent Digital Twins')}</motion.h1>
        <motion.p className="hero__sub" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>{t('An AI-powered multi-agent platform that connects farms, storage, transportation and markets to create a smarter, more efficient agricultural supply chain.')}</motion.p>
        <motion.div className="hero__btns" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }}>
          <button className="btn btn--lime" onClick={() => go('numbers')}>{t('Explore AgriTwin')}</button>
          <button className="btn btn--ghost" onClick={() => go('twin')}>{t('Discover Our Technology')}</button>
        </motion.div>
      </div>
      <button className="hero__scroll" onClick={() => go('numbers')} aria-label="Scroll down"><ChevronDown /></button>
    </section>
  )
}
