import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LayoutDashboard, CalendarDays, Refrigerator, ShoppingCart, BookOpen, User, LogOut, Leaf } from 'lucide-react'
import { useAuthStore } from '../../store'

const NAV = [
  { to: '/',        icon: LayoutDashboard, key: 'dashboard' },
  { to: '/plan',    icon: CalendarDays,    key: 'plan'      },
  { to: '/nevera',  icon: Refrigerator,    key: 'fridge'    },
  { to: '/mercado', icon: ShoppingCart,    key: 'mercado'   },
  { to: '/recetas', icon: BookOpen,        key: 'recipes'   },
  { to: '/perfil',  icon: User,            key: 'profile'   },
]

export function AppShell({ children }) {
  const { t } = useTranslation()
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-2xl font-display font-semibold text-sm transition-all duration-200 group ${
      isActive
        ? 'bg-brand-50 text-brand-700 border border-brand-100'
        : 'text-surface-500 hover:text-surface-900 hover:bg-surface-50'
    }`

  const iconClass = (isActive) =>
    isActive ? 'text-brand-600' : 'text-surface-400 group-hover:text-surface-600'

  return (
    <div className="flex h-screen bg-surface-50">
      {/* ── Sidebar desktop ── */}
      <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-white border-r border-surface-100 py-8 px-4 shrink-0">
        {/* Logo */}
        <div className="px-2 mb-8 flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-soft">
            <Leaf size={18} className="text-white" />
          </div>
          <span className="text-xl font-display font-black text-surface-900">
            Meal<span className="text-brand-600">Plan</span>
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col gap-1">
          {NAV.map(({ to, icon: Icon, key }) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
              {({ isActive }) => (
                <>
                  <Icon size={18} className={iconClass(isActive)} />
                  {t(`nav.${key}`)}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex-1" />

        {/* User */}
        <div className="border-t border-surface-100 pt-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-display font-bold text-sm shrink-0">
            {user?.name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-display font-semibold text-surface-900 truncate">{user?.name}</p>
            <p className="text-xs text-surface-400 truncate">{user?.email}</p>
          </div>
          <button onClick={handleLogout} className="p-2 rounded-xl hover:bg-red-50 text-surface-300 hover:text-red-500 transition-colors">
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile topbar */}
        <header className="lg:hidden flex items-center justify-between px-5 py-4 bg-white border-b border-surface-100 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center">
              <Leaf size={15} className="text-white" />
            </div>
            <span className="text-lg font-display font-black text-surface-900">
              Meal<span className="text-brand-600">Plan</span>
            </span>
          </div>
          <button onClick={handleLogout} className="p-2 rounded-xl hover:bg-red-50 text-surface-400 hover:text-red-500 transition-colors">
            <LogOut size={18} />
          </button>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 lg:p-8">
          <div className="max-w-5xl mx-auto page-enter">
            {children}
          </div>
        </div>
      </main>

      {/* ── Bottom nav mobile ── */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-surface-100">
        <div className="flex items-center justify-around px-2 py-2">
          {NAV.slice(0, 5).map(({ to, icon: Icon, key }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-2 rounded-2xl transition-all ${isActive ? 'text-brand-600' : 'text-surface-400'}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} className={isActive ? 'text-brand-600' : ''} />
                  <span className="text-[9px] font-display font-semibold">{t(`nav.${key}`).slice(0, 7)}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
