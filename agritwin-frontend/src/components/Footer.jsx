import { useT } from '../i18n/index.jsx'
import { ArrowUp, Github, Leaf } from 'lucide-react'
const go = (e, id) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
export default function Footer() {
  const t = useT()
  return (
    <footer id="contact" className="footer">
      <div className="container footer__in">
        <div><a href="#home" className="brand brand--light" onClick={(e) => go(e, 'home')}><span className="brand__ico"><Leaf size={20} /></span>AgriTwin</a>
          <p>{t('Smart Agriculture. Smarter Decisions.')}</p>
          <p className="muted muted--light">AI-Based Multi-Agent Digital Twin for Agricultural Supply Chain Optimization</p></div>
        <nav aria-label="Footer"><strong>{t('Quick links')}</strong>{[['home','Home'],['about','About'],['features','Features'],['analytics','Analytics'],['contact','Contact']].map(([id,l]) => <a key={id} href={`#${id}`} onClick={(e) => go(e, id)}>{t(l)}</a>)}</nav>
        <div><strong>{t('Project')}</strong><a href="https://github.com/" target="_blank" rel="noreferrer" className="gh"><Github size={18} /> GitHub (placeholder)</a>
          <button className="top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={16} /> {t('Back to top')}</button></div>
      </div>
      <p className="copy">© {new Date().getFullYear()} AgriTwin. Academic frontend demo – all data is sample data.</p>
    </footer>
  )
}
