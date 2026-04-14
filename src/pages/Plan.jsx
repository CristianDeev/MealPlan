import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { RefreshCw, Clock, ChefHat, Loader2 } from 'lucide-react'
import { usePlanStore, useAuthStore, useUIStore } from '../store'
import { fmtCOP } from '../lib/utils'
import { Button, Card, EmptyState, Badge } from '../components/ui'

const MEAL_ICONS   = { breakfast: '🌅', lunch: '☀️', dinner: '🌙' }
const MEAL_TYPES   = ['breakfast', 'lunch', 'dinner']
const DIFF_COLORS  = { easy: 'brand', medium: 'yellow', hard: 'red' }

export default function Plan() {
  const { t } = useTranslation()
  const { activePlan, isGenerating, isLoading, load, generate } = usePlanStore()
  const { showToast } = useUIStore()
  const { user } = useAuthStore()

  useEffect(() => { load() }, [])

  const handleGenerate = async () => {
    const ok = await generate()
    if (ok) showToast('✅ Plan generado')
    else    showToast('⚠️ Error generando el plan', 'error')
  }

  if (isLoading) return (
    <div className="flex items-center justify-center h-64">
      <Loader2 size={28} className="animate-spin text-brand-500" />
    </div>
  )

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-surface-900">
          {t('plan.title')}
        </h1>
        <Button variant="secondary" onClick={handleGenerate} loading={isGenerating}>
          <RefreshCw size={15} />
          {t('plan.regenerate')}
        </Button>
      </div>

      {!activePlan ? (
        <Card>
          <EmptyState
            icon="📅"
            title={t('dashboard.noActivePlan')}
            subtitle={t('dashboard.noActivePlanSub')}
            action={
              <Button onClick={handleGenerate} loading={isGenerating}>
                {t('dashboard.generatePlan')}
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {activePlan.days?.map(day => (
            <Card key={day.day} className="!p-0 overflow-hidden">
              {/* Day header */}
              <div className="px-5 py-3 bg-surface-50 border-b border-surface-100 flex items-center justify-between">
                <h3 className="font-display font-bold text-surface-900">
                  {t(`plan.day.${day.day}`)}
                </h3>
                <span className="text-xs text-surface-400 font-body">
                  {fmtCOP(day.meals?.reduce((s, m) => s + (m.recipe?.cost || 0), 0))} est.
                </span>
              </div>

              {/* Meals */}
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-surface-100">
                {MEAL_TYPES.map(type => {
                  const meal = day.meals?.find(m => m.meal_type === type)
                  return (
                    <div key={type} className="p-4">
                      <div className="flex items-center gap-1.5 mb-2">
                        <span>{MEAL_ICONS[type]}</span>
                        <p className="text-xs font-display font-semibold uppercase tracking-wide text-surface-400">
                          {t(`plan.${type}`)}
                        </p>
                      </div>

                      {meal?.recipe ? (
                        <div className="flex flex-col gap-2">
                          <p className="font-display font-bold text-surface-900 text-sm leading-snug">
                            {meal.recipe.name}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            <Badge color={DIFF_COLORS[meal.recipe.difficulty] || 'brand'}>
                              <ChefHat size={10} />
                              {t(`recipes.difficulty.${meal.recipe.difficulty}`)}
                            </Badge>
                            <Badge color="surface">
                              <Clock size={10} />
                              {t('recipes.time', { min: meal.recipe.time_min })}
                            </Badge>
                          </div>
                          <p className="text-xs text-brand-600 font-mono font-medium">
                            {fmtCOP(meal.recipe.cost)}
                          </p>
                        </div>
                      ) : (
                        <p className="text-sm text-surface-300 font-body italic">—</p>
                      )}
                    </div>
                  )
                })}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
