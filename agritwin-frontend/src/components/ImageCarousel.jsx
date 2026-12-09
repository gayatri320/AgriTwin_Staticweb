import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SLIDES } from '../data/demoData.js'

export default function ImageCarousel() {
  const [i, setI] = useState(0); const [paused, setPaused] = useState(false); const x0 = useRef(null)
  const n = SLIDES.length; const go = (d) => setI((p) => (p + d + n) % n)
  useEffect(() => { if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = setInterval(() => go(1), 4500); return () => clearInterval(t) }, [paused])
  return (
    <article className="card card--flush" aria-label="Agricultural image carousel"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (x0.current = e.touches[0].clientX)}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1) }}>
      <div className="carousel">
        <div className="carousel__track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {SLIDES.map((s, k) => (
            <figure key={s.title} className="carousel__slide" aria-hidden={k !== i}>
              <img src={s.src} alt={s.title} loading={k ? 'lazy' : 'eager'} />
              <figcaption><strong>{s.title}</strong><span>{s.text}</span></figcaption>
            </figure>
          ))}
        </div>
        <button className="arrow arrow--l" onClick={() => go(-1)} aria-label="Previous slide"><ChevronLeft /></button>
        <button className="arrow arrow--r" onClick={() => go(1)} aria-label="Next slide"><ChevronRight /></button>
        <div className="dots">{SLIDES.map((s, k) => <button key={k} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Go to slide ${k + 1}`} />)}</div>
      </div>
    </article>
  )
}
