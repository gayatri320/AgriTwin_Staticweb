import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
export default function CountUp({ to, suffix = '' }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true }); const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf; const t0 = performance.now(); const D = 1400
    const tick = (t) => { const p = Math.min((t - t0) / D, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>
}
