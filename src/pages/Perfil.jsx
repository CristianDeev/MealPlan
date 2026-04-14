import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Save, Globe, Users, Wallet, Salad } from 'lucide-react'
import { useAuthStore, useUIStore } from '../store'
import { DIET_TYPES, fmtCOP } from '../lib/utils'
import { Button, Input, Select, Card } from '../components/ui'
import api from '../lib/api'

export default function Perfil() {
  const { t, i18n } = useTranslation()
  const { user, updateUser } = useAuthStore()
  const { showToast } = useUIStore()

  const [form, setForm] = useState({
    budget:       user?.budget       || 200000,
    people_count: user?.people_count || 1,
    diet_type:    user?.diet_type    || 'normal',
    lang:         user?.lang         || 'es',
  })
  const [loading, setLoading] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const save = async () => {
    setLoading(true)
    try {
      await api.post('/api/auth/profile.php', form)
      updateUser(form)
      i18n.changeLanguage(form.lang)
      localStorage.setItem('mealplan-lang', form.lang)
      showToast(t('profile.saved'))
    } catch {
      showToast(t('common.error'), 'error')
    }
    setLoading(false)
  }

  const budgetPerPerson = form.budget / (form.people_count || 1)

  return (
    <div className="flex flex-col gap-6 max-w-lg">
      <h1 className="text-2xl lg:text-3xl font-display font-black text-surface-900">
        {t('profile.title')}
      </h1>

      {/* User info */}
      <Card className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-brand-100 flex items-center justify-center text-brand-700 font-display font-black text-2xl shrink-0">
          {user?.name?.[0]?.toUpperCase() ?? '?'}
        </div>
        <div>
          <p className="font-display font-bold text-surface-900 text-lg">{user?.name}</p>
          <p className="text-sm text-surface-400 font-body">{user?.email}</p>
        </div>
      </Card>

      {/* Budget */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-xl bg-brand-100 flex items-center justify-center">
            <Wallet size={18} className="text-brand-600" />
          </div>
          <h2 className="font-display font-bold text-surface-900">{t('profile.budget')}</h2>
        </div>

        <Input
          type="number"
          inputMode="numeric"
          value={form.budget}
          onChange={e => set('budget', parseInt(e.target.value) || 0)}
          hint={`≈ ${fmtCOP(budgetPerPerson)} por persona · ${fmtCOP(form.budget / 21)} por comida`}
        />

        {/* Budget presets */}
        <div className="flex gap-2 flex-wrap mt-3">
          {[150000, 200000, 300000, 400000].map(b => (
            <button
              key={b}
              onClick={() => set('budget', b)}
              className={`px-3 py-1.5 rounded-xl text-xs font-display font-semibold transition-all ${
                form.budget === b
                  ? 'bg-brand-600 text-white'
                  : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
              }`}
            >
              {fmtCOP(b)}
            </button>
          ))}
        </div>
      </Card>

      {/* People */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
            <Users size={18} className="text-blue-600" />
          </div>
          <h2 className="font-display font-bold text-surface-900">{t('profile.people')}</h2>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => set('people_count', Math.max(1, form.people_count - 1))}
            className="w-10 h-10 rounded-xl bg-surface-100 hover:bg-surface-200 font-display font-bold text-surface-700 text-xl flex items-center justify-center transition-all"
          >−</button>
          <span className="text-3xl font-display font-black text-surface-900 w-12 text-center">
            {form.people_count}
          </span>
          <button
            onClick={() => set('people_count', Math.min(10, form.people_count + 1))}
            className="w-10 h-10 rounded-xl bg-surface-100 hover:bg-surface-200 font-display font-bold text-surface-700 text-xl flex items-center justify-center transition-all"
          >+</button>
          <span className="text-sm text-surface-400 font-body ml-2">
            {form.people_count === 1 ? 'persona' : 'personas'}
          </span>
        </div>
      </Card>

      {/* Diet */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
            <Salad size={18} className="text-green-600" />
          </div>
          <h2 className="font-display font-bold text-surface-900">{t('profile.diet')}</h2>
        </div>

        <div className="flex flex-col gap-2">
          {DIET_TYPES.map(diet => (
            <button
              key={diet}
              onClick={() => set('diet_type', diet)}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl border-2 transition-all text-left ${
                form.diet_type === diet
                  ? 'border-brand-500 bg-brand-50'
                  : 'border-surface-100 hover:border-surface-200'
              }`}
            >
              <span className="text-xl">
                {diet === 'normal' ? '🍖' : diet === 'vegetarian' ? '🌱' : '🌾'}
              </span>
              <div>
                <p className={`font-display font-semibold text-sm ${form.diet_type === diet ? 'text-brand-700' : 'text-surface-900'}`}>
                  {t(`profile.diets.${diet}`)}
                </p>
                <p className="text-xs text-surface-400 font-body">
                  {diet === 'normal'     ? 'Incluye todo tipo de alimentos' :
                   diet === 'vegetarian' ? 'Sin carne ni pescado' :
                                          'Sin gluten ni trigo'}
                </p>
              </div>
              {form.diet_type === diet && (
                <div className="ml-auto w-5 h-5 rounded-full bg-brand-600 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </Card>

      {/* Language */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center">
            <Globe size={18} className="text-purple-600" />
          </div>
          <h2 className="font-display font-bold text-surface-900">{t('profile.language')}</h2>
        </div>

        <div className="flex gap-3">
          {[
            { code: 'es', label: 'Español', flag: '🇨🇴' },
            { code: 'en', label: 'English', flag: '🇺🇸' },
          ].map(lang => (
            <button
              key={lang.code}
              onClick={() => set('lang', lang.code)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border-2 font-display font-semibold text-sm transition-all ${
                form.lang === lang.code
                  ? 'border-brand-500 bg-brand-50 text-brand-700'
                  : 'border-surface-100 text-surface-600 hover:border-surface-200'
              }`}
            >
              <span className="text-xl">{lang.flag}</span>
              {lang.label}
            </button>
          ))}
        </div>
      </Card>

      <Button onClick={save} loading={loading} size="lg" className="w-full">
        <Save size={18} /> {t('profile.save')}
      </Button>
    </div>
  )
}
