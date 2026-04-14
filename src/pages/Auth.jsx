import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Eye, EyeOff, Loader2, Leaf } from 'lucide-react'
import { useAuthStore } from '../store'

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-surface-50 flex items-center justify-center p-4">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-100 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-50 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl opacity-80 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-brand-600 shadow-card mb-4">
            <Leaf size={28} className="text-white" />
          </div>
          <h1 className="text-3xl font-display font-black text-surface-900">
            Meal<span className="text-brand-600">Plan</span>
          </h1>
          <p className="text-surface-400 font-body text-sm mt-1">{subtitle}</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-card border border-surface-100 p-8">
          <h2 className="text-xl font-display font-bold text-surface-900 mb-6">{title}</h2>
          {children}
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-display font-semibold text-surface-500 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  )
}

const inputCls = 'w-full px-4 py-3 rounded-2xl bg-surface-50 border border-surface-200 text-surface-900 text-sm font-body focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all placeholder-surface-300'

// ─── Login ────────────────────────────────────────────────────
export function Login() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { login, isLoading, error, clearError, user } = useAuthStore()
  const [form, setForm]       = useState({ email: '', password: '' })
  const [showPwd, setShowPwd] = useState(false)

  useEffect(() => { if (user) navigate('/') }, [user])
  useEffect(() => { clearError() }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    await login(form.email, form.password)
  }

  return (
    <AuthLayout title={t('auth.welcomeBack')} subtitle={t('auth.tagline')}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        {error && (
          <div className="px-4 py-3 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-body">
            {error}
          </div>
        )}

        <Field label={t('auth.email')}>
          <input type="email" placeholder="tu@correo.com" value={form.email}
            onChange={e => set('email', e.target.value)} required className={inputCls} autoComplete="email" />
        </Field>

        <Field label={t('auth.password')}>
          <div className="relative">
            <input type={showPwd ? 'text' : 'password'} placeholder="••••••••" value={form.password}
              onChange={e => set('password', e.target.value)} required className={`${inputCls} pr-12`} autoComplete="current-password" />
            <button type="button" onClick={() => setShowPwd(v => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-surface-300 hover:text-surface-600 transition-colors">
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </Field>

        <button type="submit" disabled={isLoading}
          className="w-full mt-2 py-3.5 rounded-2xl bg-brand-600 text-white font-display font-bold text-sm hover:bg-brand-700 active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2 shadow-soft">
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          {t('auth.login')}
        </button>

        <p className="text-center text-sm font-body text-surface-400">
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="text-brand-600 hover:text-brand-700 font-semibold">{t('auth.register')}</Link>
        </p>
      </form>
    </AuthLayout>
  )
}

// ─── Register ─────────────────────────────────────────────────
export function Register() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { register, isLoading, error, clearError, user } = useAuthStore()
  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [localErr, setLocalErr] = useState('')

  useEffect(() => { if (user) navigate('/') }, [user])
  useEffect(() => { clearError() }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    setLocalErr('')
    if (form.password !== form.confirm) return setLocalErr('Las contraseñas no coinciden')
    if (form.password.length < 6)       return setLocalErr('Mínimo 6 caracteres')
    await register(form.name, form.email, form.password)
  }

  const anyErr = localErr || error

  return (
    <AuthLayout title={t('auth.createAccount')} subtitle={t('auth.tagline')}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        {anyErr && (
          <div className="px-4 py-3 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-body">{anyErr}</div>
        )}

        <Field label={t('auth.name')}>
          <input type="text" placeholder="Juan Pérez" value={form.name}
            onChange={e => set('name', e.target.value)} required className={inputCls} autoComplete="name" />
        </Field>

        <Field label={t('auth.email')}>
          <input type="email" placeholder="tu@correo.com" value={form.email}
            onChange={e => set('email', e.target.value)} required className={inputCls} autoComplete="email" />
        </Field>

        <Field label={t('auth.password')}>
          <div className="relative">
            <input type={showPwd ? 'text' : 'password'} placeholder="Mínimo 6 caracteres" value={form.password}
              onChange={e => set('password', e.target.value)} required className={`${inputCls} pr-12`} />
            <button type="button" onClick={() => setShowPwd(v => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-surface-300 hover:text-surface-600 transition-colors">
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </Field>

        <Field label={t('auth.confirm')}>
          <input type="password" placeholder="Repite la contraseña" value={form.confirm}
            onChange={e => set('confirm', e.target.value)} required className={inputCls} />
        </Field>

        <button type="submit" disabled={isLoading}
          className="w-full mt-2 py-3.5 rounded-2xl bg-brand-600 text-white font-display font-bold text-sm hover:bg-brand-700 active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2 shadow-soft">
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          {t('auth.register')}
        </button>

        <p className="text-center text-sm font-body text-surface-400">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="text-brand-600 hover:text-brand-700 font-semibold">{t('auth.login')}</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
