import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  DollarSign, Building2, Users, TrendingUp, Clock, Percent,
  Plus, ArrowRight, Sparkles, Activity, Bell
} from 'lucide-react'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Filler
} from 'chart.js'
import toast from 'react-hot-toast'
import KPICard from '@/components/ui/KPICard'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { MOCK_KPI, MOCK_REVENUE_CHART, ACTIVITY_FEED } from '@/lib/mockData'
import { useAppStore } from '@/stores/appStore'
import { useUIStore } from '@/stores/uiStore'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Filler)

const CHART_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#fff', titleColor: '#0F0F0E', bodyColor: '#6B6B6A',
      borderColor: 'rgba(20,20,20,0.08)', borderWidth: 1, padding: 12, cornerRadius: 12,
    },
  },
  scales: {
    x: { grid: { display: false }, border: { display: false }, ticks: { color: '#A3A3A2', font: { size: 11, family: 'Inter' } } },
    y: { grid: { color: 'rgba(20,20,20,0.04)' }, border: { display: false }, ticks: { color: '#A3A3A2', font: { size: 11, family: 'Inter' } } },
  },
}

const AGENTS = ['Alejandro Reyes', 'Sofia Martinez', 'Carlos López', 'Ana Torres']

function AddPropertyModal({ open, onClose }) {
  const { addProperty, properties } = useAppStore()
  const [form, setForm] = useState({ title: '', type: 'Apartment', status: 'active', price: '', area: '', bedrooms: '', bathrooms: '', location: '', agent: AGENTS[0] })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.title || !form.price || !form.location) { toast.error('Complete the required fields'); return }
    addProperty({ ...form, price: Number(form.price), area: Number(form.area) || 0, bedrooms: Number(form.bedrooms) || 0, bathrooms: Number(form.bathrooms) || 0, image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80' })
    toast.success('Property added successfully!')
    setForm({ title: '', type: 'Apartment', status: 'active', price: '', area: '', bedrooms: '', bathrooms: '', location: '', agent: AGENTS[0] })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Property" subtitle="Enter the details of the new listing"
      footer={<div className="flex justify-between"><Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button><Button variant="primary" size="sm" onClick={handleSubmit}>Add Property</Button></div>}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Title *</label>
          <input className="bloki-input w-full" placeholder="e.g. Penthouse 42A — Polanco" value={form.title} onChange={e => upd('title', e.target.value)} autoFocus />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Type</label>
            <select className="bloki-input w-full" value={form.type} onChange={e => upd('type', e.target.value)}>
              {['Apartment', 'House', 'Studio', 'Penthouse', 'Office'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Status</label>
            <select className="bloki-input w-full" value={form.status} onChange={e => upd('status', e.target.value)}>
              {['active', 'pending', 'sold', 'rented'].map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Price (MXN) *</label>
            <input className="bloki-input w-full" type="number" placeholder="4200000" value={form.price} onChange={e => upd('price', e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Area (m²)</label>
            <input className="bloki-input w-full" type="number" placeholder="320" value={form.area} onChange={e => upd('area', e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Bedrooms</label>
            <input className="bloki-input w-full" type="number" placeholder="3" value={form.bedrooms} onChange={e => upd('bedrooms', e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Bathrooms</label>
            <input className="bloki-input w-full" type="number" placeholder="2" value={form.bathrooms} onChange={e => upd('bathrooms', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Location *</label>
          <input className="bloki-input w-full" placeholder="e.g. Polanco, CDMX" value={form.location} onChange={e => upd('location', e.target.value)} />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Assigned Agent</label>
          <select className="bloki-input w-full" value={form.agent} onChange={e => upd('agent', e.target.value)}>
            {AGENTS.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
      </div>
    </Modal>
  )
}

function AddTaskModal({ open, onClose }) {
  const { addTask, properties } = useAppStore()
  const [form, setForm] = useState({ title: '', priority: 'medium', due: '', property: '' })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.title) { toast.error('Task title is required'); return }
    addTask({ title: form.title, priority: form.priority, due: form.due || 'No due date', property: form.property || null, client: null })
    toast.success('Task added!')
    setForm({ title: '', priority: 'medium', due: '', property: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Task" subtitle="Add to your task list"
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
      </div>
    </Modal>
  )
}

export default function DashboardPage() {
  const { tasks, toggleTask, notifications } = useAppStore()
  const { openAICopilotWith, openAICopilot, openNotifications } = useUIStore()
  const navigate = useNavigate()
  const [showAddProperty, setShowAddProperty] = useState(false)
  const [showAddTask, setShowAddTask] = useState(false)

  const revenueData = {
    labels: MOCK_REVENUE_CHART.labels,
    datasets: [{
      data: MOCK_REVENUE_CHART.sales,
      borderColor: '#FF5A1F',
      backgroundColor: 'rgba(255, 90, 31, 0.06)',
      borderWidth: 2.5,
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 6,
      pointHoverBackgroundColor: '#FF5A1F',
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 2,
    }],
  }

  const barData = {
    labels: MOCK_REVENUE_CHART.labels.slice(-6),
    datasets: [
      { label: 'Sales', data: MOCK_REVENUE_CHART.sales.slice(-6), backgroundColor: 'rgba(255, 90, 31, 0.8)', borderRadius: 8, borderSkipped: false },
      { label: 'Rentals', data: MOCK_REVENUE_CHART.rentals.slice(-6), backgroundColor: 'rgba(124, 108, 255, 0.8)', borderRadius: 8, borderSkipped: false },
    ],
  }

  const pendingTasks = tasks.filter(t => t.status !== 'completed')
  const unreadNotifs = notifications.filter(n => !n.read).length

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <PageHeader
        title="Good morning, Alejandro 👋"
        subtitle="Here's what's happening with your portfolio today."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" icon={Bell} onClick={openNotifications} className="hidden sm:flex relative">
              Activity
              {unreadNotifs > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center">{unreadNotifs}</span>
              )}
            </Button>
            <Button variant="primary" size="sm" icon={Plus} onClick={() => setShowAddProperty(true)}>
              <span className="hidden sm:inline">Add Property</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </div>
        }
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 lg:gap-4 mb-6 lg:mb-8">
        <KPICard label="Total Revenue" value={MOCK_KPI.totalRevenue.value} change={MOCK_KPI.totalRevenue.change} prefix="$" icon={DollarSign} color="primary" delay={0} />
        <KPICard label="Active Listings" value={MOCK_KPI.activeListings.value} change={MOCK_KPI.activeListings.change} icon={Building2} color="blue" delay={0.05} />
        <KPICard label="Total Clients" value={MOCK_KPI.totalClients.value} change={MOCK_KPI.totalClients.change} icon={Users} color="secondary" delay={0.1} />
        <KPICard label="Closed Deals" value={MOCK_KPI.closedDeals.value} change={MOCK_KPI.closedDeals.change} icon={TrendingUp} color="emerald" delay={0.15} />
        <KPICard label="Days on Market" value={MOCK_KPI.avgDaysOnMarket.value} change={MOCK_KPI.avgDaysOnMarket.change} suffix=" d" icon={Clock} color="amber" delay={0.2} />
        <KPICard label="Conversion" value={MOCK_KPI.conversionRate.value} change={MOCK_KPI.conversionRate.change} suffix="%" icon={Percent} color="rose" delay={0.25} decimals={1} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6 mb-4 lg:mb-6">
        <motion.div className="xl:col-span-2 bloki-card p-5 lg:p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
          <div className="flex items-start justify-between mb-5">
            <div>
              <h2 className="text-[15px] font-semibold font-heading text-bloki-text-primary">Revenue Overview</h2>
              <p className="text-[12px] text-bloki-text-tertiary mt-0.5">Sales across 12 months</p>
            </div>
            <button
              onClick={() => openAICopilotWith('Analyze my revenue trend for 2024 and provide insights on seasonality, growth opportunities, and what months I should plan campaigns.')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-secondary-50 text-secondary text-[11px] font-medium hover:bg-secondary-100 transition-colors"
            >
              <Sparkles size={11} /> AI Analysis
            </button>
          </div>
          <div className="h-48 lg:h-56"><Line data={revenueData} options={CHART_OPTIONS} /></div>
        </motion.div>

        <motion.div className="bloki-card p-5 lg:p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }}>
          <div className="mb-5">
            <h2 className="text-[15px] font-semibold font-heading text-bloki-text-primary">Deal Mix</h2>
            <p className="text-[12px] text-bloki-text-tertiary mt-0.5">Last 6 months</p>
          </div>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary" /><span className="text-[12px] text-bloki-text-secondary">Sales</span></div>
            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-secondary" /><span className="text-[12px] text-bloki-text-secondary">Rentals</span></div>
          </div>
          <div className="h-44"><Bar data={barData} options={{ ...CHART_OPTIONS, plugins: { ...CHART_OPTIONS.plugins, legend: { display: false } } }} /></div>
        </motion.div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
        {/* Activity */}
        <motion.div className="xl:col-span-2 bloki-card p-5 lg:p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold font-heading text-bloki-text-primary">Live Activity</h2>
            <button
              onClick={() => navigate('/admin/audit')}
              className="flex items-center gap-1.5 text-[13px] text-primary hover:text-primary-600 font-medium transition-colors"
            >
              View all <ArrowRight size={13} />
            </button>
          </div>
          <div className="space-y-3 lg:space-y-4">
            {ACTIVITY_FEED.map((item, i) => (
              <motion.div key={item.id} className="flex items-start gap-3" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.45 + i * 0.05 }}>
                <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-bloki-bg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] lg:text-[11px] font-semibold text-bloki-text-secondary">{item.user.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] lg:text-[13px] text-bloki-text-primary leading-snug">
                    <span className="font-semibold">{item.user}</span>
                    <span className="text-bloki-text-secondary"> {item.action} </span>
                    <span className="font-medium">{item.target}</span>
                  </p>
                  <p className="text-[11px] text-bloki-text-tertiary mt-0.5">{item.time}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-pill text-[10px] font-medium hidden sm:inline-flex ${item.type === 'ai' ? 'bg-secondary-50 text-secondary' : item.type === 'contract' ? 'bg-emerald-50 text-emerald-700' : item.type === 'property' ? 'bg-primary-50 text-primary' : 'bg-bloki-bg text-bloki-text-secondary'}`}>
                  {item.type}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tasks */}
        <motion.div className="bloki-card p-5 lg:p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.45 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold font-heading text-bloki-text-primary">Today's Tasks</h2>
            <span className="w-6 h-6 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center">
              {pendingTasks.length}
            </span>
          </div>
          <div className="space-y-2 lg:space-y-3">
            {tasks.slice(0, 5).map((task, i) => (
              <motion.div
                key={task.id}
                className={`flex items-start gap-3 p-2.5 lg:p-3 rounded-xl transition-colors cursor-pointer ${task.status === 'completed' ? 'opacity-50' : 'hover:bg-bloki-bg'}`}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: task.status === 'completed' ? 0.5 : 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.04 }}
                onClick={() => toggleTask(task.id)}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 mt-0.5 transition-colors ${task.status === 'completed' ? 'bg-emerald-500 border-emerald-500' : 'border-bloki-border-md hover:border-primary-300'}`}>
                  {task.status === 'completed' && <svg viewBox="0 0 16 16" fill="none" className="w-full h-full p-0.5"><path d="M3 8l3.5 3.5L13 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-[12px] lg:text-[13px] font-medium leading-snug ${task.status === 'completed' ? 'line-through text-bloki-text-tertiary' : 'text-bloki-text-primary'}`}>{task.title}</p>
                  <p className="text-[11px] text-bloki-text-tertiary mt-0.5">{task.due}</p>
                </div>
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${task.priority === 'high' ? 'bg-red-400' : task.priority === 'medium' ? 'bg-amber-400' : 'bg-bloki-border-md'}`} />
              </motion.div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button
              className="flex-1 py-2.5 rounded-xl text-[13px] font-medium text-primary hover:bg-primary-50 transition-colors flex items-center justify-center gap-1.5"
              onClick={() => setShowAddTask(true)}
            >
              <Plus size={14} /> Add Task
            </button>
            <button
              className="py-2.5 px-3 rounded-xl text-[13px] font-medium text-bloki-text-tertiary hover:bg-bloki-bg hover:text-bloki-text-secondary transition-colors flex items-center gap-1"
              onClick={() => navigate('/app/tasks')}
            >
              View all <ArrowRight size={12} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* AI Banner */}
      <motion.div
        className="mt-4 lg:mt-6 p-4 lg:p-5 rounded-card bg-gradient-to-r from-secondary-50 to-primary-50 border border-bloki-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-secondary flex items-center justify-center flex-shrink-0">
            <Sparkles size={16} className="text-white" />
          </div>
          <div>
            <p className="text-[14px] font-semibold text-bloki-text-primary">AI Copilot ready</p>
            <p className="text-[12px] lg:text-[13px] text-bloki-text-secondary">Ask me to analyze your pipeline, score leads, or generate property descriptions.</p>
          </div>
        </div>
        <Button
          variant="ai"
          size="sm"
          icon={Sparkles}
          className="flex-shrink-0 w-full sm:w-auto"
          onClick={() => openAICopilotWith('Give me a summary of my portfolio performance today and 3 specific actions I should take to close more deals this week.')}
        >
          Ask AI
        </Button>
      </motion.div>

      <AddPropertyModal open={showAddProperty} onClose={() => setShowAddProperty(false)} />
      <AddTaskModal open={showAddTask} onClose={() => setShowAddTask(false)} />
    </motion.div>
  )
}
