import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Sparkles, ChevronRight, AlertTriangle, Clock, Users } from 'lucide-react'
import { useAuthStore, usePlanStore, useFridgeStore, useUIStore } from '../store'
import { fmtCOP, daysUntil } from '../lib/utils'
import { Button, Card, EmptyState, Stat } from '../components/ui'

const MEAL_ICONS = { breakfast: '🌅', lunch: '☀️', dinner: '🌙' }

export default function Dashboard() {
  const { t }    = useTranslation()
  const { user } = useAuthStore()
  const { activePlan, load: loadPlan, isGenerating, generate, getSpent, getTodayMeals } = usePlanStore()
  const { items, load: loadFridge, getExpiringSoon } = useFridgeStore()
  const { showToast } = useUIStore()

  useEffect(() => { loadPlan(); loadFridge() }, [])

  const hour      = new Date().getHours()
  const greeting  = hour < 12 ? t('dashboard.greeting_morning') : hour < 18 ? t('dashboard.greeting_afternoon') : t('dashboard.greeting_evening')
  const budget    = user?.budget || 0
  const spent     = getSpent()
  const remaining = budget - spent
  const expiring  = getExpiringSoon()
  const today     = getTodayMeals()

  const handleGenerate = async () => {
    const ok = await generate()
    if (ok) showToast('✅ Plan generado exitosamente')
    else    showToast('⚠️ Error generando el plan', 'error')
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-surface-400 text-sm font-body">
            {new Date().toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <h1 className="text-2xl lg:text-3xl font-display font-black text-surface-900 mt-1">
            {greeting}, {user?.name?.split(' ')[0]} 👋
          </h1>
        </div>
        <Button onClick={handleGenerate} loading={isGenerating} className="hidden lg:flex shrink-0">
          <Sparkles size={16} />
          {t('dashboard.generatePlan')}
        </Button>
      </div>

      {/* Budget hero */}
      <Card className="bg-gradient-to-br from-brand-600 to-brand-700 border-0 text-white">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-brand-200 text-xs font-display font-semibold uppercase tracking-wide mb-1">
                {t('dashboard.weeklyBudget')}
              </p>
              <p className="text-4xl font-display font-black">{fmtCOP(budget)}</p>
            </div>
            <div className="flex gap-6">
              <div>
                <p className="text-brand-200 text-xs font-body mb-0.5">{t('dashboard.spent')}</p>
                <p className="text-xl font-display font-bold">{fmtCOP(spent)}</p>
              </div>
              <div className="w-px bg-brand-500" />
              <div>
                <p className="text-brand-200 text-xs font-body mb-0.5">{t('dashboard.remaining')}</p>
                <p className={`text-xl font-display font-bold ${remaining < 0 ? 'text-red-300' : 'text-brand-100'}`}>
                  {fmtCOP(remaining)}
                </p>
              </div>
            </div>
          </div>
          {/* Budget progress ring */}
          <div className="relative w-20 h-20 shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="white" strokeWidth="3"
                strokeDasharray={`${Math.min((spent / budget) * 100, 100)} 100`}
                strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-display font-bold text-white">
                {budget > 0 ? Math.round((spent / budget) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Budget bar */}
        <div className="mt-4">
          <div className="h-2 bg-brand-500 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${Math.min((spent / budget) * 100, 100)}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="!p-4">
          <Stat label={t('nav.fridge')} value={items.length} sub={`ingredientes`} color="text-brand-600" />
        </Card>
        <Card className="!p-4">
          <Stat label="Personas" value={user?.people_count || 1} sub={`en tu hogar`} />
        </Card>
        <Card className="!p-4">
          <Stat label="Vencen pronto" value={expiring.length} sub={`ingredientes`} color={expiring.length > 0 ? 'text-red-500' : 'text-surface-900'} />
        </Card>
      </div>

      {/* Today's meals */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-display font-bold uppercase tracking-wide text-surface-400">
            {t('dashboard.todayMeals')}
          </h2>
          <Link to="/plan" className="text-xs text-brand-600 font-display font-semibold hover:text-brand-700 flex items-center gap-1">
            Ver plan <ChevronRight size={14} />
          </Link>
        </div>

        {today ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {['breakfast', 'lunch', 'dinner'].map(meal => {
              const m = today.meals?.find(x => x.meal_type === meal)
              return (
                <Card key={meal} className="!p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{MEAL_ICONS[meal]}</span>
                    <p className="text-xs font-display font-semibold uppercase tracking-wide text-surface-400">
                      {t(`plan.${meal}`)}
                    </p>
                  </div>
                  {m ? (
                    <>
                      <p className="font-display font-bold text-surface-900 text-sm leading-snug">{m.recipe?.name}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-surface-400 flex items-center gap-1">
                          <Clock size={11} /> {m.recipe?.time_min} min
                        </span>
                        <span className="text-xs text-surface-400 flex items-center gap-1">
                          <Users size={11} /> {user?.people_count || 1}
                        </span>
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-surface-300 font-body italic">Sin planear</p>
                  )}
                </Card>
              )
            })}
          </div>
        ) : (
          <Card>
            <EmptyState
              icon="📅"
              title={t('dashboard.noActivePlan')}
              subtitle={t('dashboard.noActivePlanSub')}
              action={
                <Button onClick={handleGenerate} loading={isGenerating}>
                  <Sparkles size={16} /> {t('dashboard.generatePlan')}
                </Button>
              }
            />
          </Card>
        )}
      </div>

      {/* Expiring items warning */}
      {expiring.length > 0 && (
        <div>
          <h2 className="text-sm font-display font-bold uppercase tracking-wide text-surface-400 mb-3">
            {t('dashboard.expiringItems')}
          </h2>
          <div className="flex flex-col gap-2">
            {expiring.slice(0, 3).map(item => {
              const days = daysUntil(item.expires_at)
              return (
                <div key={item.id} className="flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-100 rounded-2xl">
                  <AlertTriangle size={16} className="text-red-500 shrink-0" />
                  <p className="flex-1 text-sm font-body text-surface-700">
                    <strong className="font-semibold">{item.name}</strong>
                    {' — '}
                    {days <= 0
                      ? <span className="text-red-600 font-semibold">{t('fridge.expiredLabel')}</span>
                      : <span className="text-red-500">{t('fridge.expiresIn', { days })}</span>
                    }
                  </p>
                  <span className="text-xs text-surface-400 font-body">{item.quantity} {item.unit}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Mobile generate button */}
      <Button onClick={handleGenerate} loading={isGenerating} className="lg:hidden w-full">
        <Sparkles size={16} /> {t('dashboard.generatePlan')}
      </Button>
    </div>
  )
}
