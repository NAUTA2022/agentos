import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, CheckSquare, Clock, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { useAppStore } from '@/stores/appStore'

const PROPERTIES = ['Penthouse 42A — Polanco', 'Villa Los Pinos — Lomas', 'Studio Reforma 222', 'Torre Ángel PH-3', 'Departamento Santa Fe 8B', 'Casa Colonial — Coyoacán']

function AddTaskModal({ open, onClose }) {
  const { addTask, properties } = useAppStore()
  const [form, setForm] = useState({ title: '', priority: 'medium', due: '', property: '', client: '' })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.title) { toast.error('Task title is required'); return }
    addTask({ title: form.title, priority: form.priority, due: form.due || 'No due date', property: form.property || null, client: form.client || null })
    toast.success('Task added!')
    setForm({ title: '', priority: 'medium', due: '', property: '', client: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Task" subtitle="Add a task to your list"
      footer={<div className="flex justify-between"><Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button><Button variant="primary" size="sm" onClick={handleSubmit}>Add Task</Button></div>}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Task Title *</label>
          <input className="bloki-input w-full" placeholder="e.g. Follow up with Roberto Mendoza" value={form.title} onChange={e => upd('title', e.target.value)} autoFocus />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Priority</label>
            <select className="bloki-input w-full" value={form.priority} onChange={e => upd('priority', e.target.value)}>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">⚪ Low</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Due Date</label>
            <input className="bloki-input w-full" type="date" value={form.due} onChange={e => upd('due', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Related Property</label>
          <select className="bloki-input w-full" value={form.property} onChange={e => upd('property', e.target.value)}>
            <option value="">None</option>
            {properties.map(p => <option key={p.id} value={p.title}>{p.title}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Client (optional)</label>
          <input className="bloki-input w-full" placeholder="e.g. Roberto Mendoza" value={form.client} onChange={e => upd('client', e.target.value)} />
        </div>
      </div>
    </Modal>
  )
}

export default function TasksPage() {
  const { tasks, toggleTask, deleteTask } = useAppStore()
  const [showAddTask, setShowAddTask] = useState(false)
  const [hoveredId, setHoveredId] = useState(null)

  const groups = [
    { label: 'Today', items: tasks.filter(t => t.status !== 'completed').slice(0, 3) },
    { label: 'Upcoming', items: tasks.filter(t => t.status !== 'completed').slice(3) },
    { label: 'Completed', items: tasks.filter(t => t.status === 'completed') },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title="Tasks"
        subtitle={`${tasks.filter(t => t.status !== 'completed').length} pending · ${tasks.filter(t => t.status === 'completed').length} completed`}
        actions={<Button variant="primary" size="sm" icon={Plus} onClick={() => setShowAddTask(true)}>New Task</Button>}
      />

      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.label}>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-[14px] font-semibold text-bloki-text-secondary uppercase tracking-wider">{group.label}</h2>
              <span className="w-5 h-5 rounded-full bg-bloki-bg flex items-center justify-center text-[11px] font-bold text-bloki-text-tertiary">{group.items.length}</span>
            </div>
            <div className="bloki-card overflow-hidden">
              {group.items.length === 0 && (
                <div className="px-6 py-8 text-center">
                  <CheckSquare size={24} className="text-bloki-text-tertiary mx-auto mb-2 opacity-40" />
                  <p className="text-[14px] text-bloki-text-tertiary">Nothing here yet</p>
                </div>
              )}
              <AnimatePresence initial={false}>
                {group.items.map((task, i) => (
                  <motion.div
                    key={task.id}
                    layout
                    className="flex items-center gap-4 px-6 py-4 border-b last:border-0 border-bloki-border hover:bg-bloki-bg/50 transition-colors cursor-pointer group"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8, height: 0, paddingTop: 0, paddingBottom: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onMouseEnter={() => setHoveredId(task.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <button
                      onClick={() => { toggleTask(task.id); toast.success(task.status === 'completed' ? 'Task reopened' : 'Task completed! ✓') }}
                      className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${task.status === 'completed' ? 'bg-emerald-500 border-emerald-500' : 'border-bloki-border-md group-hover:border-primary-300'}`}
                    >
                      {task.status === 'completed' && (
                        <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3"><path d="M3 8l3.5 3.5L13 5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-[14px] font-medium ${task.status === 'completed' ? 'line-through text-bloki-text-tertiary' : 'text-bloki-text-primary'}`}>{task.title}</p>
                      {(task.property || task.client) && (
                        <p className="text-[12px] text-bloki-text-tertiary mt-0.5">
                          {[task.property, task.client].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-[12px] text-bloki-text-tertiary"><Clock size={12}/>{task.due}</div>
                      <span className={`w-2 h-2 rounded-full ${task.priority === 'high' ? 'bg-red-400' : task.priority === 'medium' ? 'bg-amber-400' : 'bg-bloki-border-md'}`} />
                      <motion.button
                        onClick={e => { e.stopPropagation(); deleteTask(task.id); toast.success('Task deleted') }}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:text-red-500 hover:bg-red-50 transition-all"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredId === task.id ? 1 : 0 }}
                      >
                        <Trash2 size={13} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>

      {/* Quick add at bottom */}
      <motion.button
        className="mt-6 w-full py-4 rounded-2xl border-2 border-dashed border-bloki-border text-[14px] text-bloki-text-tertiary hover:border-primary-300 hover:text-primary hover:bg-primary-50/50 transition-all flex items-center justify-center gap-2"
        onClick={() => setShowAddTask(true)}
        whileHover={{ scale: 1.005 }}
      >
        <Plus size={16} /> Add a new task
      </motion.button>

      <AddTaskModal open={showAddTask} onClose={() => setShowAddTask(false)} />
    </motion.div>
  )
}
