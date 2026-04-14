import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, AlertTriangle } from 'lucide-react'
import { useFridgeStore, useUIStore } from '../store'
import { CATEGORIES, UNITS, fmtDate, daysUntil, catClass } from '../lib/utils'
import { Button, Card, EmptyState, Modal, Input, Select, Badge } from '../components/ui'

function AddItemModal() {
  const { t } = useTranslation()
  const { addItem } = useFridgeStore()
  const { modal, closeModal, showToast } = useUIStore()
  const INIT = { name: '', quantity: '', unit: 'unidad', category: 'otros', expires_at: '' }
  const [form, setForm] = useState(INIT)
  const [err,  setErr]  = useState({})

  useEffect(() => { if (modal === 'addItem') { setForm(INIT); setErr({}) } }, [modal])
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const save = async () => {
    const e = {}
    if (!form.name.trim())    e.name     = 'Requerido'
    if (!form.quantity)        e.quantity = 'Requerido'
    if (Object.keys(e).length) return setErr(e)
    const ok = await addItem(form)
    if (ok) { showToast('✅ Ingrediente agregado'); closeModal() }
    else      showToast('⚠️ Error al agregar', 'error')
  }

  return (
    <Modal id="addItem" title={t('fridge.addItem')}>
      <div className="flex flex-col gap-4">
        <Input label={t('fridge.ingredient')} placeholder="Ej: Leche, Arroz..." value={form.name}
          onChange={e => set('name', e.target.value)} error={err.name} autoComplete="off" />

        <div className="grid grid-cols-2 gap-3">
          <Input label={t('fridge.quantity')} type="number" inputMode="decimal" placeholder="0" value={form.quantity}
            onChange={e => set('quantity', e.target.value)} error={err.quantity} />
          <Select label={t('fridge.unit')} value={form.unit} onChange={e => set('unit', e.target.value)}>
            {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
          </Select>
        </div>

        <Select label={t('fridge.category')} value={form.category} onChange={e => set('category', e.target.value)}>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{t(`fridge.categories.${c}`)}</option>
          ))}
        </Select>

        <Input label={t('fridge.expires')} type="date" value={form.expires_at}
          onChange={e => set('expires_at', e.target.value)} />

        <div className="flex gap-3 pt-2">
          <Button variant="secondary" className="flex-1" onClick={closeModal}>{t('common.cancel')}</Button>
          <Button className="flex-1" onClick={save}>{t('common.add')}</Button>
        </div>
      </div>
    </Modal>
  )
}

export default function Nevera() {
  const { t } = useTranslation()
  const { items, load, removeItem } = useFridgeStore()
  const { openModal, showToast } = useUIStore()
  const [catFilter, setCatFilter] = useState('todos')

  useEffect(() => { load() }, [])

  const handleDelete = async (id, name) => {
    await removeItem(id)
    showToast(`🗑️ ${name} eliminado`)
  }

  const filtered = catFilter === 'todos' ? items : items.filter(i => i.category === catFilter)

  // Group by category
  const grouped = CATEGORIES.reduce((acc, cat) => {
    const list = filtered.filter(i => i.category === cat)
    if (list.length) acc[cat] = list
    return acc
  }, {})

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-surface-900">
          {t('fridge.title')}
        </h1>
        <Button onClick={() => openModal('addItem')}>
          <Plus size={16} /> {t('fridge.addItem')}
        </Button>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap">
        {['todos', ...CATEGORIES].map(cat => (
          <button
            key={cat}
            onClick={() => setCatFilter(cat)}
            className={`px-4 py-2 rounded-2xl font-display font-semibold text-sm transition-all ${
              catFilter === cat
                ? 'bg-brand-600 text-white shadow-soft'
                : 'bg-white border border-surface-200 text-surface-500 hover:text-surface-900 hover:border-surface-300'
            }`}
          >
            {cat === 'todos' ? 'Todos' : t(`fridge.categories.${cat}`)}
          </button>
        ))}
      </div>

      {/* Stats pill */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-brand-50 border border-brand-100 rounded-2xl w-fit">
        <span className="text-brand-600 font-display font-bold text-sm">{items.length}</span>
        <span className="text-brand-500 text-sm font-body">ingredientes en tu nevera</span>
      </div>

      {/* Items */}
      {Object.keys(grouped).length === 0 ? (
        <Card>
          <EmptyState
            icon="🧊"
            title={t('fridge.empty')}
            subtitle={t('fridge.emptySub')}
            action={<Button onClick={() => openModal('addItem')}><Plus size={16} />{t('fridge.addItem')}</Button>}
          />
        </Card>
      ) : (
        Object.entries(grouped).map(([cat, catItems]) => (
          <div key={cat}>
            <h3 className="text-xs font-display font-bold uppercase tracking-widest text-surface-400 mb-3 px-1">
              {t(`fridge.categories.${cat}`)} ({catItems.length})
            </h3>
            <div className="flex flex-col gap-2">
              {catItems.map(item => {
                const days    = daysUntil(item.expires_at)
                const expired = days !== null && days <= 0
                const soon    = days !== null && days > 0 && days <= 3

                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl border bg-white transition-all group ${
                      expired ? 'border-red-200 bg-red-50' : soon ? 'border-orange-200 bg-orange-50' : 'border-surface-100 hover:border-surface-200'
                    }`}
                  >
                    {/* Category dot */}
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 ${catClass(cat)}`}>
                      {cat === 'lacteos' ? '🥛' : cat === 'carnes' ? '🥩' : cat === 'verduras' ? '🥦' : cat === 'granos' ? '🌾' : cat === 'frutas' ? '🍎' : '📦'}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-semibold text-surface-900 text-sm">{item.name}</p>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span className="text-xs text-surface-400 font-body">{item.quantity} {item.unit}</span>
                        {item.expires_at && (
                          <span className={`text-xs font-body flex items-center gap-1 ${expired ? 'text-red-600 font-semibold' : soon ? 'text-orange-500' : 'text-surface-400'}`}>
                            {(expired || soon) && <AlertTriangle size={10} />}
                            {expired ? t('fridge.expiredLabel') : days !== null ? t('fridge.expiresIn', { days }) : ''}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Delete */}
                    <button
                      onClick={() => handleDelete(item.id, item.name)}
                      className="p-2 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-red-50 text-surface-300 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        ))
      )}

      <AddItemModal />
    </div>
  )
}
