import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { FileText, ShoppingCart, CheckCircle2, Circle } from 'lucide-react'
import { usePlanStore, useAuthStore } from '../store'
import { fmtCOP, catClass } from '../lib/utils'
import { Button, Card, EmptyState, Badge } from '../components/ui'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

const CAT_ICONS = { lacteos:'🥛', carnes:'🥩', verduras:'🥦', granos:'🌾', frutas:'🍎', otros:'📦' }

export default function Mercado() {
  const { t } = useTranslation()
  const { shoppingList, load, activePlan } = usePlanStore()
  const { user } = useAuthStore()

  useEffect(() => { load() }, [])

  const total  = shoppingList.reduce((s, i) => s + (i.estimated_cost || 0), 0)
  const budget = user?.budget || 0
  const diff   = budget - total

  // Group by category
  const grouped = shoppingList.reduce((acc, item) => {
    const cat = item.category || 'otros'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(item)
    return acc
  }, {})

  const exportPDF = () => {
    const doc = new jsPDF()

    // Header
    doc.setFillColor(22, 163, 74)
    doc.rect(0, 0, 210, 35, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text('MealPlan — Lista de Mercado', 14, 16)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(`Generado el ${new Date().toLocaleDateString('es-CO')} · Presupuesto: ${fmtCOP(budget)}`, 14, 27)

    autoTable(doc, {
      startY: 45,
      head: [['Ingrediente', 'Cantidad', 'Unidad', 'Categoría', 'Costo est.']],
      body: shoppingList.map(i => [
        i.name,
        i.quantity,
        i.unit,
        i.category,
        fmtCOP(i.estimated_cost || 0),
      ]),
      styles:      { fontSize: 10, cellPadding: 4 },
      headStyles:  { fillColor: [22, 163, 74], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [240, 253, 244] },
      columnStyles: { 4: { halign: 'right' } },
    })

    // Total
    const y = doc.lastAutoTable.finalY + 10
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(22, 163, 74)
    doc.text(`Total estimado: ${fmtCOP(total)}`, 14, y)
    doc.setTextColor(diff < 0 ? 220 : 100, diff < 0 ? 50 : 160, diff < 0 ? 50 : 100)
    doc.setFontSize(10)
    doc.text(`Diferencia con presupuesto: ${diff < 0 ? '-' : '+'}${fmtCOP(Math.abs(diff))}`, 14, y + 8)

    doc.save('mealplan-mercado.pdf')
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-surface-900">
          {t('mercado.title')}
        </h1>
        {shoppingList.length > 0 && (
          <Button variant="secondary" onClick={exportPDF}>
            <FileText size={15} /> {t('mercado.exportPDF')}
          </Button>
        )}
      </div>

      {!activePlan || shoppingList.length === 0 ? (
        <Card>
          <EmptyState
            icon="🛒"
            title={t('mercado.empty')}
            subtitle={t('mercado.emptySub')}
          />
        </Card>
      ) : (
        <>
          {/* Cost summary */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: t('mercado.totalCost'), value: fmtCOP(total),  color: 'text-surface-900' },
              { label: t('mercado.budget'),    value: fmtCOP(budget), color: 'text-brand-600'   },
              { label: t('mercado.difference'),value: `${diff < 0 ? '-' : '+'}${fmtCOP(Math.abs(diff))}`, color: diff < 0 ? 'text-red-500' : 'text-brand-600' },
            ].map(s => (
              <Card key={s.label} className="!p-4 text-center">
                <p className="text-xs font-display font-semibold uppercase tracking-wide text-surface-400 mb-1">{s.label}</p>
                <p className={`text-lg font-display font-bold ${s.color}`}>{s.value}</p>
              </Card>
            ))}
          </div>

          {/* Budget bar */}
          <div className="px-4 py-3 bg-brand-50 border border-brand-100 rounded-2xl">
            <div className="flex justify-between text-xs font-body text-brand-600 mb-2">
              <span>Costo estimado</span>
              <span>{Math.round((total / budget) * 100)}% del presupuesto</span>
            </div>
            <div className="h-2.5 bg-brand-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${total > budget ? 'bg-red-500' : 'bg-brand-500'}`}
                style={{ width: `${Math.min((total / budget) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Items by category */}
          {Object.entries(grouped).map(([cat, catItems]) => (
            <div key={cat}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">{CAT_ICONS[cat] || '📦'}</span>
                <h3 className="text-xs font-display font-bold uppercase tracking-widest text-surface-400">
                  {cat} ({catItems.length})
                </h3>
              </div>
              <div className="flex flex-col gap-2">
                {catItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 px-4 py-3 bg-white border border-surface-100 rounded-2xl hover:border-surface-200 transition-all">
                    <ShoppingCart size={16} className="text-brand-400 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-semibold text-surface-900 text-sm">{item.name}</p>
                      <p className="text-xs text-surface-400 font-body">{item.quantity} {item.unit}</p>
                    </div>
                    <p className="font-mono font-medium text-sm text-brand-600 shrink-0">{fmtCOP(item.estimated_cost || 0)}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Total footer */}
          <div className="flex items-center justify-between px-5 py-4 bg-brand-600 rounded-2xl text-white">
            <span className="font-display font-bold">{t('mercado.totalCost')}</span>
            <span className="font-mono font-bold text-lg">{fmtCOP(total)}</span>
          </div>
        </>
      )}
    </div>
  )
}
