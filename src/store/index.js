import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../lib/api'
import i18n from '../i18n'

// ─── Auth Store ───────────────────────────────────────────────
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
          const res = await api.post('/api/auth/login.php', { email, password })
          set({ user: res.data.user, token: res.data.token, isLoading: false })
          if (res.data.user?.lang) {
            i18n.changeLanguage(res.data.user.lang)
            localStorage.setItem('mealplan-lang', res.data.user.lang)
          }
          return true
        } catch (err) {
          set({ error: err.response?.data?.message || 'Error al iniciar sesión', isLoading: false })
          return false
        }
      },

      register: async (name, email, password) => {
        set({ isLoading: true, error: null })
        try {
          const res = await api.post('/api/auth/register.php', { name, email, password })
          set({ user: res.data.user, token: res.data.token, isLoading: false })
          return true
        } catch (err) {
          set({ error: err.response?.data?.message || 'Error al registrarse', isLoading: false })
          return false
        }
      },

      updateUser: (updates) => set(s => ({ user: { ...s.user, ...updates } })),

      logout: () => {
        set({ user: null, token: null })
        usePlanStore.getState().reset()
        useFridgeStore.getState().reset()
      },

      clearError: () => set({ error: null }),
    }),
    { name: 'mealplan-auth', partialize: s => ({ user: s.user, token: s.token }) }
  )
)

// ─── Fridge Store ─────────────────────────────────────────────
export const useFridgeStore = create(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      load: async () => {
        set({ isLoading: true })
        try {
          const res = await api.get('/api/fridge/list.php')
          set({ items: res.data.items || [], isLoading: false })
        } catch { set({ isLoading: false }) }
      },

      addItem: async (item) => {
        try {
          const res = await api.post('/api/fridge/add.php', item)
          set(s => ({ items: [res.data.item, ...s.items] }))
          return true
        } catch { return false }
      },

      removeItem: async (id) => {
        try {
          await api.post('/api/fridge/delete.php', { id })
          set(s => ({ items: s.items.filter(i => i.id !== id) }))
        } catch {}
      },

      getExpiringSoon: () => {
        const threeDays = new Date()
        threeDays.setDate(threeDays.getDate() + 3)
        return get().items.filter(i => {
          if (!i.expires_at) return false
          return new Date(i.expires_at) <= threeDays
        })
      },

      reset: () => set({ items: [] }),
    }),
    { name: 'mealplan-fridge' }
  )
)

// ─── Plan Store ───────────────────────────────────────────────
export const usePlanStore = create(
  persist(
    (set, get) => ({
      activePlan: null,
      shoppingList: [],
      isGenerating: false,
      isLoading: false,

      generate: async () => {
        set({ isGenerating: true })
        try {
          const res = await api.post('/api/plan/generate.php', {})
          set({ activePlan: res.data.plan, shoppingList: res.data.shoppingList, isGenerating: false })
          return true
        } catch {
          set({ isGenerating: false })
          return false
        }
      },

      load: async () => {
        set({ isLoading: true })
        try {
          const res = await api.get('/api/plan/active.php')
          set({ activePlan: res.data.plan, shoppingList: res.data.shoppingList || [], isLoading: false })
        } catch { set({ isLoading: false }) }
      },

      getTodayMeals: () => {
        const plan = get().activePlan
        if (!plan?.days) return null
        const dow = new Date().getDay() || 7 // 1=Mon...7=Sun
        return plan.days.find(d => d.day === dow) || null
      },

      getSpent: () => {
        const plan = get().activePlan
        if (!plan?.days) return 0
        return plan.days.reduce((sum, day) => {
          return sum + (day.meals || []).reduce((s, m) => s + (m.recipe?.cost || 0), 0)
        }, 0)
      },

      reset: () => set({ activePlan: null, shoppingList: [] }),
    }),
    { name: 'mealplan-plan' }
  )
)

// ─── UI Store ─────────────────────────────────────────────────
export const useUIStore = create((set) => ({
  toast: null,
  modal: null,
  modalData: null,

  showToast: (msg, type = 'success') => {
    set({ toast: { msg, type, id: Date.now() } })
    setTimeout(() => set({ toast: null }), 3500)
  },

  openModal:  (name, data = null) => set({ modal: name, modalData: data }),
  closeModal: () => set({ modal: null, modalData: null }),
}))
