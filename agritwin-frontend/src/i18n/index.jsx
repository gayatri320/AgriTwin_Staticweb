import { createContext, useContext, useEffect, useState } from 'react'
import { hi, mr } from './dict.js'
export const LANGS = [['en', 'English', 'EN'], ['hi', 'हिन्दी', 'HI'], ['mr', 'मराठी', 'MR']]
const D = { hi, mr }
const Ctx = createContext({ lang: 'en', setLang: () => {}, t: (s) => s })
export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('agritwin_lang') || 'en' } catch { return 'en' } })
  useEffect(() => { document.documentElement.lang = lang; try { localStorage.setItem('agritwin_lang', lang) } catch {} }, [lang])
  const t = (s) => (D[lang] && D[lang][s]) || s
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>
}
export const useLang = () => useContext(Ctx)
export const useT = () => useContext(Ctx).t
