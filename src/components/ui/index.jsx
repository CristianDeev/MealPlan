import React, { useEffect, useRef } from 'react'
import { X, Loader2, CheckCircle2, AlertCircle, Info } from 'lucide-react'
import { useUIStore } from '../../store'

// ─── Button ──────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', loading, className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-2xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]'
  const variants = {
    primary:   'bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500 shadow-soft',
    secondary: 'bg-white text-surface-700 hover:bg-surface-50 focus:ring-surface-300 border border-surface-200 shadow-soft',
    danger:    'bg-red-50 text-red-600 hover:bg-red-100 focus:ring-red-400 border border-red-100',
    ghost:     'text-surface-600 hover:text-surface-900 hover:bg-surface-100 focus:ring-surface-300',
    outline:   'border-2 border-brand-600 text-brand-600 hover:bg-brand-50 focus:ring-brand-500',
  }
  const sizes = {
    xs: 'px-3 py-1.5 text-xs',
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  }
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading && <Loader2 size={14} className="animate-spin" />}
      {children}
    </button>
  )
}

// ─── Input ───────────────────────────────────────────────────
export function Input({ label, error, hint, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-display font-semibold text-surface-500 uppercase tracking-wide">{label}</label>}
      <input
        className={`w-full px-4 py-3 rounded-2xl bg-white border text-surface-900 placeholder-surface-300 text-sm font-body transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 ${error ? 'border-red-300 bg-red-50' : 'border-surface-200'} ${className}`}
        {...props}
      />
      {hint  && <span className="text-xs text-surface-400">{hint}</span>}
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  )
}

// ─── Select ──────────────────────────────────────────────────
export function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-display font-semibold text-surface-500 uppercase tracking-wide">{label}</label>}
      <select
        className={`w-full px-4 py-3 rounded-2xl bg-white border border-surface-200 text-surface-900 text-sm font-body transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 ${error ? 'border-red-300' : ''} ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  )
}

// ─── Modal ───────────────────────────────────────────────────
export function Modal({ id, title, children, size = 'md' }) {
  const { modal, closeModal } = useUIStore()
  const open = modal === id
  const ref  = useRef()
  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-2xl' }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div
      ref={ref}
      onClick={e => { if (e.target === ref.current) closeModal() }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm animate-fade-in"
    >
      <div className={`w-full ${sizes[size]} bg-white rounded-t-3xl sm:rounded-3xl shadow-float animate-slide-up overflow-hidden`}>
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-surface-100">
          <h2 className="text-base font-display font-bold text-surface-900">{title}</h2>
          <button onClick={closeModal} className="p-2 rounded-xl hover:bg-surface-100 text-surface-400 hover:text-surface-700 transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-5 overflow-y-auto max-h-[80vh]">{children}</div>
      </div>
    </div>
  )
}

// ─── Toast ───────────────────────────────────────────────────
export function Toast() {
  const { toast } = useUIStore()
  if (!toast) return null

  const config = {
    success: { icon: CheckCircle2, cls: 'bg-white border-brand-200 text-surface-800', iconCls: 'text-brand-500' },
    error:   { icon: AlertCircle,  cls: 'bg-white border-red-200 text-surface-800',   iconCls: 'text-red-500'   },
    info:    { icon: Info,         cls: 'bg-white border-surface-200 text-surface-800', iconCls: 'text-blue-500' },
  }
  const { icon: Icon, cls, iconCls } = config[toast.type] || config.success

  return (
    <div key={toast.id} className={`fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-5 py-3.5 rounded-2xl border shadow-float font-body text-sm whitespace-nowrap animate-slide-up ${cls}`}>
      <Icon size={18} className={iconCls} />
      {toast.msg}
    </div>
  )
}

// ─── Badge ───────────────────────────────────────────────────
export function Badge({ children, color = 'brand', className = '' }) {
  const colors = {
    brand:   'bg-brand-100 text-brand-700',
    red:     'bg-red-100 text-red-700',
    yellow:  'bg-yellow-100 text-yellow-700',
    blue:    'bg-blue-100 text-blue-700',
    surface: 'bg-surface-100 text-surface-600',
  }
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-display font-semibold ${colors[color] || colors.surface} ${className}`}>
      {children}
    </span>
  )
}

// ─── Card ─────────────────────────────────────────────────────
export function Card({ children, className = '', onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-3xl border border-surface-100 shadow-soft p-5 ${onClick ? 'cursor-pointer hover:shadow-card hover:-translate-y-0.5 transition-all duration-200' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

// ─── Empty State ──────────────────────────────────────────────
export function EmptyState({ icon = '🍽️', title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
      <div className="text-5xl">{icon}</div>
      <p className="font-display font-bold text-surface-600 text-base">{title}</p>
      {subtitle && <p className="text-sm font-body text-surface-400 max-w-xs leading-relaxed">{subtitle}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

// ─── Stat ─────────────────────────────────────────────────────
export function Stat({ label, value, sub, color = 'text-surface-900' }) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-xs font-display font-semibold uppercase tracking-wide text-surface-400">{label}</p>
      <p className={`text-2xl font-display font-bold ${color}`}>{value}</p>
      {sub && <p className="text-xs text-surface-400 font-body">{sub}</p>}
    </div>
  )
}
