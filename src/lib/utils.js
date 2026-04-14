export const CATEGORIES = ['lacteos', 'carnes', 'verduras', 'granos', 'frutas', 'otros']

export const UNITS = ['unidad', 'gr', 'kg', 'ml', 'lt', 'taza', 'cdta', 'cda', 'paquete', 'bolsa']

export const DIET_TYPES = ['normal', 'vegetarian', 'glutenFree']

export function fmtCOP(n) {
  return '$' + Math.abs(n ?? 0).toLocaleString('es-CO', { maximumFractionDigits: 0 })
}

export function fmtDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function daysUntil(dateStr) {
  if (!dateStr) return null
  const diff = new Date(dateStr) - new Date()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export function catClass(cat) {
  const map = {
    lacteos:  'cat-lacteos',
    carnes:   'cat-carnes',
    verduras: 'cat-verduras',
    granos:   'cat-granos',
    frutas:   'cat-frutas',
    otros:    'cat-otros',
  }
  return map[cat] || 'cat-otros'
}

export function diffClass(diff) {
  return { easy: 'diff-easy', medium: 'diff-medium', hard: 'diff-hard' }[diff] || 'diff-easy'
}
