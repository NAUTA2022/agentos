import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { Plus, MoreHorizontal, DollarSign, Clock, Sparkles, X, Trash2, Edit2, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { useAppStore } from '@/stores/appStore'
import { useUIStore } from '@/stores/uiStore'
import { formatCurrency } from '@/lib/utils'

const COLUMN_COLORS = {
  lead: { accent: '#3B82F6', bg: 'bg-blue-50', text: 'text-blue-700' },
  qualified: { accent: '#8B5CF6', bg: 'bg-violet-50', text: 'text-violet-700' },
  proposal: { accent: '#F59E0B', bg: 'bg-amber-50', text: 'text-amber-700' },
  negotiation: { accent: '#EF4444', bg: 'bg-red-50', text: 'text-red-700' },
  closed: { accent: '#10B981', bg: 'bg-emerald-50', text: 'text-emerald-700' },
}

function CardMenu({ card, onDelete, columns, onMove }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button onClick={e => { e.stopPropagation(); setOpen(!open) }} className="w-6 h-6 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
        <MoreHorizontal size={13} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="absolute right-0 top-8 z-50 w-48 bg-white rounded-2xl shadow-float border border-bloki-border overflow-hidden" initial={{ opacity: 0, scale: 0.95, y: -8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -8 }} transition={{ duration: 0.15 }}>
            <p className="px-3 pt-3 pb-1 text-[10px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">Move to</p>
            {columns.map(col => (
              <button key={col.id} onClick={() => { onMove(col.id); setOpen(false) }} className="w-full text-left px-3 py-2 text-[13px] text-bloki-text-secondary hover:bg-bloki-bg transition-colors flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: COLUMN_COLORS[col.id]?.accent || '#ccc' }} />{col.title}
              </button>
            ))}
            <div className="border-t border-bloki-border mx-3 my-1" />
            <button onClick={() => { onDelete(); setOpen(false) }} className="w-full text-left px-3 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-colors flex items-center gap-2">
              <Trash2 size={13} />Delete card
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function KanbanCard({ card, index, columns, onDelete, onMove }) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        // Plain div — dnd needs full transform control. Never use motion.div with `layout` here.
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            // Always spread dnd's style first (contains the translate transform)
            ...provided.draggableProps.style,
            // Add visual drag feedback on top without overriding translate
            ...(snapshot.isDragging && {
              transform: provided.draggableProps.style?.transform
                ? `${provided.draggableProps.style.transform} rotate(1.5deg) scale(1.02)`
                : 'rotate(1.5deg) scale(1.02)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
              zIndex: 9999,
            }),
          }}
          className={`bg-white rounded-2xl p-4 border border-bloki-border cursor-grab active:cursor-grabbing select-none transition-shadow duration-200 kanban-card-enter ${
            snapshot.isDragging ? '' : 'shadow-card hover:shadow-card-hover'
          }`}
        >
          <div className="flex items-start justify-between mb-3">
            <p className="text-[13px] font-semibold text-bloki-text-primary leading-snug">{card.client}</p>
            <CardMenu card={card} columns={columns} onDelete={onDelete} onMove={onMove} />
          </div>
          <p className="text-[12px] text-bloki-text-secondary mb-3 truncate">{card.property}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-[12px] font-semibold text-bloki-text-primary">
              <DollarSign size={12} className="text-primary" />
              {formatCurrency(card.value, 'MXN')}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-bloki-text-tertiary">
              <Clock size={11} />{card.days}d
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-bloki-border flex items-center justify-between">
            <span className="text-[11px] text-bloki-text-tertiary">{card.agent}</span>
            <span className={`px-2 py-0.5 rounded-pill text-[10px] font-semibold ${
              card.priority === 'high'   ? 'bg-red-50 text-red-600' :
              card.priority === 'medium' ? 'bg-amber-50 text-amber-600' :
                                           'bg-bloki-bg text-bloki-text-tertiary'
            }`}>{card.priority}</span>
          </div>
        </div>
      )}
    </Draggable>
  )
}

function AddDealModal({ open, onClose, defaultColumn, columns }) {
  const { addKanbanCard } = useAppStore()
  const [form, setForm] = useState({ client: '', property: '', value: '', agent: 'Alejandro Reyes', priority: 'medium', column: defaultColumn || 'lead' })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  useEffect(() => { if (open) setForm(f => ({ ...f, column: defaultColumn || 'lead' })) }, [open, defaultColumn])

  const handleSubmit = () => {
    if (!form.client || !form.property) { toast.error('Client and property are required'); return }
    addKanbanCard(form.column, { client: form.client, property: form.property, value: Number(form.value) || 0, agent: form.agent, priority: form.priority, days: 0 })
    toast.success('Deal added to pipeline!')
    setForm({ client: '', property: '', value: '', agent: 'Alejandro Reyes', priority: 'medium', column: defaultColumn || 'lead' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Deal" subtitle="Add a new deal to the pipeline"
      footer={<div className="flex justify-between"><Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button><Button variant="primary" size="sm" onClick={handleSubmit}>Add Deal</Button></div>}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Client Name *</label>
          <input className="bloki-input w-full" placeholder="e.g. Roberto Mendoza" value={form.client} onChange={e => upd('client', e.target.value)} />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Property *</label>
          <input className="bloki-input w-full" placeholder="e.g. Penthouse 42A — Polanco" value={form.property} onChange={e => upd('property', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Deal Value (MXN)</label>
            <input className="bloki-input w-full" type="number" placeholder="4200000" value={form.value} onChange={e => upd('value', e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Priority</label>
            <select className="bloki-input w-full" value={form.priority} onChange={e => upd('priority', e.target.value)}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Stage</label>
            <select className="bloki-input w-full" value={form.column} onChange={e => upd('column', e.target.value)}>
              {columns.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Agent</label>
            <input className="bloki-input w-full" placeholder="Agent name" value={form.agent} onChange={e => upd('agent', e.target.value)} />
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default function CRMPage() {
  const { kanbanColumns, deleteKanbanCard, updateKanbanColumns } = useAppStore()
  const { openAICopilotWith } = useUIStore()
  const [columns, setColumns] = useState(kanbanColumns)
  const [showAddDeal, setShowAddDeal] = useState(false)
  const [addDealColumn, setAddDealColumn] = useState('lead')

  // Sync with store when cards are added/deleted externally
  useEffect(() => { setColumns(kanbanColumns) }, [kanbanColumns])

  const handleDragEnd = (result) => {
    const { destination, source } = result
    if (!destination) return
    if (destination.droppableId === source.droppableId && destination.index === source.index) return
    const newCols = JSON.parse(JSON.stringify(columns))
    const fromCol = newCols.find(c => c.id === source.droppableId)
    const toCol = newCols.find(c => c.id === destination.droppableId)
    const [card] = fromCol.cards.splice(source.index, 1)
    toCol.cards.splice(destination.index, 0, card)
    setColumns(newCols)           // immediate optimistic update
    updateKanbanColumns(newCols)  // persist to store — no scroll/refresh needed
  }

  const handleMoveCard = (cardId, toColumnId) => {
    const fromCol = columns.find(c => c.cards.some(card => card.id === cardId))
    if (!fromCol || fromCol.id === toColumnId) return
    const newCols = JSON.parse(JSON.stringify(columns))
    const src = newCols.find(c => c.id === fromCol.id)
    const dst = newCols.find(c => c.id === toColumnId)
    const idx = src.cards.findIndex(c => c.id === cardId)
    const [card] = src.cards.splice(idx, 1)
    dst.cards.push(card)
    setColumns(newCols)
    updateKanbanColumns(newCols)
    toast.success('Deal moved!')
  }

  const totalValue = columns.flatMap(c => c.cards).reduce((acc, c) => acc + c.value, 0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <PageHeader
        title="CRM Pipeline"
        subtitle={`${columns.flatMap(c => c.cards).length} deals · ${formatCurrency(totalValue, 'MXN')} pipeline`}
        actions={
          <>
            <Button variant="secondary" size="sm" icon={Sparkles} onClick={() => openAICopilotWith('Analyze my CRM pipeline and score all leads by priority. Which deals should I focus on this week?')}>AI Score All</Button>
            <Button variant="primary" size="sm" icon={Plus} onClick={() => { setAddDealColumn('lead'); setShowAddDeal(true) }}>Add Deal</Button>
          </>
        }
      />

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-2 px-2">
          {columns.map((column, colIdx) => {
            const colors = COLUMN_COLORS[column.id] || COLUMN_COLORS.lead
            const colValue = column.cards.reduce((acc, c) => acc + c.value, 0)
            return (
              // Use plain div for columns — motion transforms on parents break dnd portal positioning
              <div key={column.id} className="flex-shrink-0 w-72">
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: colors.accent }} />
                    <span className="text-[13px] font-semibold text-bloki-text-primary">{column.title}</span>
                    <span className={`px-2 py-0.5 rounded-pill text-[11px] font-bold ${colors.bg} ${colors.text}`}>{column.cards.length}</span>
                  </div>
                  <button onClick={() => { setAddDealColumn(column.id); setShowAddDeal(true) }} className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-white hover:shadow-soft transition-all">
                    <Plus size={13} />
                  </button>
                </div>
                <div className="text-[11px] text-bloki-text-tertiary px-1 mb-3">{formatCurrency(colValue, 'MXN')} total</div>
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`space-y-3 min-h-[200px] rounded-2xl p-2 transition-colors duration-150 relative ${
                        snapshot.isDraggingOver
                          ? 'bg-primary-50/60 ring-2 ring-primary-200 ring-inset'
                          : 'bg-transparent'
                      }`}
                    >
                      {column.cards.map((card, i) => (
                        <KanbanCard
                          key={card.id} card={card} index={i}
                          columns={columns}
                          onDelete={() => { deleteKanbanCard(card.id); toast.success('Deal removed') }}
                          onMove={(toColId) => handleMoveCard(card.id, toColId)}
                        />
                      ))}
                      {provided.placeholder}
                      {snapshot.isDraggingOver && column.cards.length === 0 && (
                        <div className="absolute inset-2 rounded-xl border-2 border-dashed border-primary-300 flex items-center justify-center pointer-events-none">
                          <p className="text-[12px] text-primary font-medium">Drop here</p>
                        </div>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            )
          })}
        </div>
      </DragDropContext>

      <AddDealModal open={showAddDeal} onClose={() => setShowAddDeal(false)} defaultColumn={addDealColumn} columns={columns} />
    </motion.div>
  )
}
