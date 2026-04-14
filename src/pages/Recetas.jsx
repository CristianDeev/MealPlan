import React, { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, Clock, Users, ChefHat, X, Loader2, RefreshCw } from 'lucide-react'
import { fmtCOP } from '../lib/utils'
import { Card, Badge, EmptyState } from '../components/ui'
import api from '../lib/api'

const MEAL_EMOJI = { breakfast: '🌅', lunch: '☀️', dinner: '🌙' }

function RecipeCard({ recipe, lang, t, onClick }) {
  const name      = lang === 'en' ? (recipe.name_en || recipe.name) : recipe.name
  const mealTypes = (recipe.meal_types || '').split(',').filter(Boolean)
  const diffColor = { easy: 'brand', medium: 'yellow', hard: 'red' }
  const emoji     =
    recipe.vegetarian        ? '🥗' :
    recipe.time_min < 15     ? '⚡' :
    mealTypes.includes('breakfast') ? '🌅' :
    mealTypes.includes('dinner')    ? '🌙' : '🍳'

  return (
    <Card onClick={onClick} className="cursor-pointer flex flex-col gap-3">
      <div className="w-full h-28 rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 flex items-center justify-center text-5xl">
        {emoji}
      </div>
      <div className="flex gap-1 flex-wrap">
        {mealTypes.map(type => (
          <span key={type} className="text-xs text-surface-400 font-body">
            {MEAL_EMOJI[type]} {t(`plan.${type}`)}
          </span>
        ))}
      </div>
      <div className="flex-1">
        <h3 className="font-display font-bold text-surface-900 text-base leading-snug line-clamp-2">{name}</h3>
        {recipe.description && (
          <p className="text-xs text-surface-400 font-body mt-1 line-clamp-2">{recipe.description}</p>
        )}
      </div>
      <div className="flex items-center justify-between mt-auto pt-1">
        <div className="flex gap-1.5 flex-wrap">
          <Badge color={diffColor[recipe.difficulty] || 'brand'}>
            <ChefHat size={10} /> {t(`recipes.difficulty.${recipe.difficulty}`)}
          </Badge>
          <Badge color="surface">
            <Clock size={10} /> {t('recipes.time', { min: recipe.time_min })}
          </Badge>
          {recipe.vegetarian ? <Badge color="brand">🌱</Badge> : null}
        </div>
        <span className="text-xs font-mono font-semibold text-brand-600 shrink-0">
          {fmtCOP(recipe.cost_estimate)}
        </span>
      </div>
    </Card>
  )
}

function RecipeModal({ recipe, onClose, t, lang }) {
  if (!recipe) return null
  const name = lang === 'en' ? (recipe.name_en || recipe.name) : recipe.name

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm animate-fade-in"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-float animate-slide-up overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 pt-6 pb-4 border-b border-surface-100 flex items-start justify-between gap-4 shrink-0">
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-display font-bold text-surface-900 leading-snug">{name}</h2>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Badge color={recipe.difficulty === 'easy' ? 'brand' : recipe.difficulty === 'medium' ? 'yellow' : 'red'}>
                <ChefHat size={10} /> {t(`recipes.difficulty.${recipe.difficulty}`)}
              </Badge>
              <Badge color="surface"><Clock size={10} /> {t('recipes.time', { min: recipe.time_min })}</Badge>
              <Badge color="surface"><Users size={10} /> {t('recipes.servings', { n: recipe.servings })}</Badge>
              {recipe.vegetarian ? <Badge color="brand">🌱 Vegetariana</Badge> : null}
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-surface-100 text-surface-400 shrink-0">
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center justify-between px-4 py-3 bg-brand-50 border border-brand-100 rounded-2xl">
              <span className="text-xs font-body text-brand-700">Por porción</span>
              <span className="font-mono font-bold text-brand-700 text-sm">{fmtCOP(recipe.cost_estimate)}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 bg-surface-50 border border-surface-100 rounded-2xl">
              <span className="text-xs font-body text-surface-600">Total</span>
              <span className="font-mono font-semibold text-surface-700 text-sm">{fmtCOP(recipe.cost_estimate * recipe.servings)}</span>
            </div>
          </div>

          {recipe.ingredients?.length > 0 && (
            <div>
              <h3 className="font-display font-bold text-surface-900 mb-3">{t('recipes.ingredients')}</h3>
              <div className="flex flex-col gap-2">
                {recipe.ingredients.map((ing, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-2.5 bg-surface-50 rounded-2xl">
                    <span className="text-sm font-body text-surface-700">{ing.ingredient_name || ing.name}</span>
                    <span className="text-sm font-mono text-surface-500">{ing.quantity} {ing.unit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {recipe.steps?.length > 0 ? (
            <div>
              <h3 className="font-display font-bold text-surface-900 mb-3">{t('recipes.steps')}</h3>
              <div className="flex flex-col gap-3">
                {recipe.steps.map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-display font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-sm font-body text-surface-700 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="px-4 py-3 bg-surface-50 rounded-2xl">
              <p className="text-sm text-surface-400 font-body italic">
                {recipe.description || 'Prepara los ingredientes y cocínalos siguiendo el método tradicional.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Recetas() {
  const { t, i18n } = useTranslation()
  const [recipes,  setRecipes]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)
  const [search,   setSearch]   = useState('')
  const [filter,   setFilter]   = useState('all')
  const [mealType, setMealType] = useState('all')
  const [selected, setSelected] = useState(null)

  const FILTERS = [
    { id: 'all',        label: t('recipes.filters.all') },
    { id: 'easy',       label: t('recipes.filters.easy') },
    { id: 'fast',       label: t('recipes.filters.fast') },
    { id: 'vegetarian', label: t('recipes.filters.vegetarian') },
  ]

  const MEAL_FILTERS = [
    { id: 'all',       label: 'Todas' },
    { id: 'breakfast', label: '🌅 Desayuno' },
    { id: 'lunch',     label: '☀️ Almuerzo' },
    { id: 'dinner',    label: '🌙 Cena' },
  ]

  const loadRecipes = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get('/api/recipes/list.php')
      setRecipes(res.data.recipes || [])
    } catch {
      setError('No se pudieron cargar las recetas. Verifica que el backend esté corriendo.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadRecipes() }, [])

  const filtered = useMemo(() => {
    return recipes.filter(r => {
      const name  = i18n.language === 'en' ? (r.name_en || r.name) : r.name
      const types = (r.meal_types || '').split(',')

      const matchSearch = !search || name.toLowerCase().includes(search.toLowerCase())
      const matchFilter =
        filter === 'all'        ? true :
        filter === 'easy'       ? r.difficulty === 'easy' :
        filter === 'fast'       ? r.time_min < 20 :
        filter === 'vegetarian' ? !!r.vegetarian : true
      const matchMeal = mealType === 'all' ? true : types.includes(mealType)

      return matchSearch && matchFilter && matchMeal
    })
  }, [recipes, search, filter, mealType, i18n.language])

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-black text-surface-900">
            {t('recipes.title')}
          </h1>
          {!loading && (
            <p className="text-sm text-surface-400 font-body mt-0.5">
              {recipes.length} recetas disponibles
            </p>
          )}
        </div>
        <button onClick={loadRecipes} title="Recargar"
          className="p-2.5 rounded-2xl bg-white border border-surface-200 text-surface-400 hover:text-brand-600 hover:border-brand-200 transition-all">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-300" />
        <input type="text" placeholder={t('recipes.search')} value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-surface-200 text-surface-900 text-sm font-body focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all placeholder-surface-300" />
      </div>

      {/* Meal type tabs */}
      <div className="flex gap-2 flex-wrap">
        {MEAL_FILTERS.map(f => (
          <button key={f.id} onClick={() => setMealType(f.id)}
            className={`px-4 py-2 rounded-2xl font-display font-semibold text-sm transition-all ${
              mealType === f.id
                ? 'bg-surface-900 text-white'
                : 'bg-white border border-surface-200 text-surface-500 hover:text-surface-900 hover:border-surface-300'
            }`}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Difficulty filter */}
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-2xl font-display font-semibold text-sm transition-all ${
              filter === f.id
                ? 'bg-brand-600 text-white'
                : 'bg-white border border-surface-200 text-surface-500 hover:text-surface-900'
            }`}>
            {f.label}
          </button>
        ))}
      </div>

      {/* States */}
      {loading && (
        <div className="flex items-center justify-center py-20 gap-3">
          <Loader2 size={24} className="animate-spin text-brand-500" />
          <span className="text-surface-400 font-body text-sm">Cargando recetas...</span>
        </div>
      )}

      {error && !loading && (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <p className="text-red-500 font-body text-sm max-w-sm">{error}</p>
          <button onClick={loadRecipes}
            className="px-4 py-2 bg-brand-600 text-white rounded-2xl font-display font-semibold text-sm hover:bg-brand-700 transition-all">
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && (
        <p className="text-xs text-surface-400 font-body">
          {filtered.length} receta{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
        </p>
      )}

      {!loading && !error && filtered.length === 0 && (
        <Card><EmptyState icon="🍽️" title={t('recipes.noResults')} subtitle="Prueba con otros filtros" /></Card>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} lang={i18n.language} t={t} onClick={() => setSelected(recipe)} />
          ))}
        </div>
      )}

      {selected && <RecipeModal recipe={selected} onClose={() => setSelected(null)} t={t} lang={i18n.language} />}
    </div>
  )
}
