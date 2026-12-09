import { useState } from 'react'
import { motion } from 'framer-motion'
import { Leaf, Mail, Lock, User, Phone } from 'lucide-react'
import { useT } from '../i18n/index.jsx'
import { LangMenu } from './Navbar.jsx'

const ROLES = [['farmer', 'Farmer'], ['fpo', 'FPO'], ['storage', 'Warehouse'], ['transport', 'Transporter']]
export default function Auth({ mode, onAuth }) {
  const t = useT(); const login = mode === 'login'
  const [f, setF] = useState({ role: '', name: '', email: '', phone: '', pw: '' }); const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    if (!f.role) return setErr(t('Select Role'))
    if (!f.email.includes('@')) return setErr('Enter a valid email address')
    if (f.pw.length < 4) return setErr('Password must have at least 4 characters')
    onAuth({ role: f.role, name: f.name || 'Demo User', email: f.email })
  }
  const demo = (role) => onAuth({ role, name: 'Demo User', email: 'demo@agritwin.app' })
  const Field = ({ icon: I, ...p }) => <label className="field"><I size={16} /><input {...p} /></label>
  return (
    <div className="auth">
      <div className="auth__bg" aria-hidden="true"><i /><i /><i /></div>
      <div className="auth__top"><a href="#/" className="brand"><span className="brand__ico"><Leaf size={20} /></span>AgriTwin</a><LangMenu /></div>
      <motion.form className="auth__card" onSubmit={submit} initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5 }} noValidate>
        <h1>{login ? t('Login') : t('Create Account')}</h1>
        <p className="muted">{login ? t('Sign in to your AgriTwin account') : t('Join the agricultural revolution')}</p>
        <select className="field field--sel" value={f.role} onChange={set('role')} aria-label={t('Select Role')}>
          <option value="">{t('Select Role')}</option>{ROLES.map(([v, l]) => <option key={v} value={v}>{t(l)}</option>)}</select>
        {!login && <Field icon={User} placeholder={t('Full Name')} value={f.name} onChange={set('name')} aria-label={t('Full Name')} />}
        <Field icon={Mail} type="email" placeholder={t('Email')} value={f.email} onChange={set('email')} aria-label={t('Email')} />
        {!login && <Field icon={Phone} type="tel" placeholder={t('Phone Number')} value={f.phone} onChange={set('phone')} aria-label={t('Phone Number')} />}
        <Field icon={Lock} type="password" placeholder={t('Password')} value={f.pw} onChange={set('pw')} aria-label={t('Password')} />
        {login && <div className="auth__row"><label><input type="checkbox" /> {t('Remember me')}</label><a href="#/login" onClick={(e) => e.preventDefault()}>{t('Forgot Password?')}</a></div>}
        {err && <p className="auth__err" role="alert">{err}</p>}
        <button className="btn btn--green auth__go" type="submit">{login ? t('Login') : t('Create Account')}</button>
        <p className="muted auth__alt">{login ? t("Don't have an account?") : t('Already have an account?')} <a href={login ? '#/signup' : '#/login'}>{login ? t('Create Account') : t('Login')}</a></p>
        <p className="auth__demo">{t('Demo only – any details work. No real account is created.')}</p>
        {login && <div className="auth__quick"><span>{t('Quick demo access')}</span>{ROLES.map(([v, l]) => <button type="button" key={v} onClick={() => demo(v)}>{t(l)}</button>)}</div>}
      </motion.form>
    </div>
  )
}
