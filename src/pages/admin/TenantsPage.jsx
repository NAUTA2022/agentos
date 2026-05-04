import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MoreHorizontal, Building, Users, Database, Cpu, Trash2, PauseCircle, PlayCircle, ExternalLink } from 'lucide-react'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { useAppStore } from '@/stores/appStore'

function CreateTenantModal({ open, onClose }) {
  const { addTenant } = useAppStore()
  const [form, setForm] = useState({ name: '', slug: '', plan: 'starter', status: 'active' })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const generateSlug = (name) => name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

  const handleNameChange = (val) => {
    upd('name', val)
    if (!form.slug || form.slug === generateSlug(form.name)) {
      upd('slug', generateSlug(val))
    }
  }

  const handleSubmit = () => {
    if (!form.name || !form.slug) { toast.error('Name and workspace URL are required'); return }
    addTenant({ name: form.name, slug: form.slug, plan: form.plan, status: form.status })
    toast.success(`Tenant "${form.name}" created!`)
    setForm({ name: '', slug: '', plan: 'starter', status: 'active' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Create Tenant" subtitle="Add a new workspace to the platform"
      footer={<div className="flex justify-between"><Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button><Button variant="primary" size="sm" onClick={handleSubmit}>Create Tenant</Button></div>}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Company Name *</label>
          <input className="bloki-input w-full" placeholder="e.g. Propiedades Elite" value={form.name} onChange={e => handleNameChange(e.target.value)} autoFocus />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Workspace URL *</label>
          <div className="flex items-center gap-0 rounded-xl overflow-hidden ring-1 ring-bloki-border focus-within:ring-primary-200 transition-all">
            <span className="px-3 py-3 bg-bloki-bg text-[13px] text-bloki-text-tertiary border-r border-bloki-border flex-shrink-0">bloki.io/</span>
            <input className="flex-1 px-3 py-3 outline-none text-[13px] text-bloki-text-primary bg-white" placeholder="propiedades-elite" value={form.slug} onChange={e => upd('slug', generateSlug(e.target.value))} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Plan</label>
            <select className="bloki-input w-full" value={form.plan} onChange={e => upd('plan', e.target.value)}>
              <option value="starter">Starter</option>
              <option value="pro">Pro</option>
              <option value="enterprise">Enterprise</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Status</label>
            <select className="bloki-input w-full" value={form.status} onChange={e => upd('status', e.target.value)}>
              <option value="active">Active</option>
              <option value="trial">Trial</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>
    </Modal>
  )
}

function TenantMenu({ tenant }) {
  const { updateTenant, tenants } = useAppStore()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useState(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  })

  const toggleSuspend = () => {
    const newStatus = tenant.status === 'suspended' ? 'active' : 'suspended'
    updateTenant(tenant.id, { status: newStatus })
    toast.success(newStatus === 'suspended' ? `"${tenant.name}" suspended` : `"${tenant.name}" reactivated`)
    setOpen(false)
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={e => { e.stopPropagation(); setOpen(!open) }}
        className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors"
      >
        <MoreHorizontal size={14} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute right-0 top-9 z-50 w-48 bg-white rounded-2xl shadow-float border border-bloki-border overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ duration: 0.15 }}
          >
            <button
              onClick={() => { toast(`Opening ${tenant.slug}.bloki.io...`); setOpen(false) }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-bloki-text-secondary hover:bg-bloki-bg transition-colors"
            >
              <ExternalLink size={13} />Open workspace
            </button>
            <button
              onClick={toggleSuspend}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-bloki-text-secondary hover:bg-bloki-bg transition-colors"
            >
              {tenant.status === 'suspended'
                ? <><PlayCircle size={13} />Reactivate</>
                : <><PauseCircle size={13} />Suspend</>
              }
            </button>
            <div className="border-t border-bloki-border mx-3 my-1" />
            <button
              onClick={() => {
                updateTenant(tenant.id, { status: 'suspended', aiCredits: 0 })
                toast.error(`"${tenant.name}" has been deactivated`)
                setOpen(false)
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={13} />Delete tenant
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const PLAN_COLORS = {
  enterprise: 'bg-secondary-50 text-secondary',
  pro: 'bg-primary-50 text-primary',
  starter: 'bg-bloki-bg text-bloki-text-secondary',
}

export default function TenantsPage() {
  const { tenants } = useAppStore()
  const [showCreate, setShowCreate] = useState(false)

  const activeCount = tenants.filter(t => t.status === 'active').length
  const totalStorage = tenants.reduce((acc, t) => acc + parseInt(t.storage), 0)
  const totalCredits = tenants.reduce((acc, t) => acc + t.aiCredits, 0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-start justify-between mb-6 lg:mb-8 gap-4">
        <div>
          <h1 className="text-[20px] lg:text-h3 font-heading font-bold">Tenant Management</h1>
          <p className="text-bloki-text-secondary mt-1">Manage all workspace tenants and their plans</p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} onClick={() => setShowCreate(true)} className="flex-shrink-0">
          <span className="hidden sm:inline">Create Tenant</span>
          <span className="sm:hidden">Create</span>
        </Button>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Tenants', value: tenants.length, Icon: Building },
          { label: 'Active', value: activeCount, Icon: Users },
          { label: 'Total Storage', value: `${totalStorage} GB`, Icon: Database },
          { label: 'AI Credits', value: totalCredits.toLocaleString(), Icon: Cpu },
        ].map(({ label, value, Icon }) => (
          <div key={label} className="bloki-card p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
              <Icon size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-[12px] text-bloki-text-tertiary">{label}</p>
              <p className="text-[20px] font-bold font-heading text-bloki-text-primary">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <AnimatePresence>
          {tenants.map((t, i) => (
            <motion.div
              key={t.id}
              className="bloki-card p-6 hover:shadow-card-hover transition-shadow"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white text-[14px] font-bold flex-shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-bloki-text-primary">{t.name}</p>
                    <p className="text-[12px] text-bloki-text-tertiary">{t.slug}.bloki.io</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold ${t.status === 'active' ? 'bg-emerald-50 text-emerald-700' : t.status === 'suspended' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-700'}`}>
                    {t.status}
                  </span>
                  <TenantMenu tenant={t} />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  ['Plan', <span key="plan" className={`px-2 py-0.5 rounded-pill text-[11px] font-semibold capitalize ${PLAN_COLORS[t.plan] || 'bg-bloki-bg text-bloki-text-secondary'}`}>{t.plan}</span>],
                  ['Agents', t.agents],
                  ['Properties', t.properties],
                  ['Revenue', `$${t.revenue.toLocaleString()}`],
                ].map(([k, v]) => (
                  <div key={k} className="p-3 rounded-xl bg-bloki-bg text-center">
                    <p className="text-[11px] text-bloki-text-tertiary mb-1">{k}</p>
                    <div className="flex items-center justify-center">
                      {typeof v === 'string' || typeof v === 'number' ? (
                        <p className="text-[14px] font-bold text-bloki-text-primary">{v}</p>
                      ) : v}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-bloki-text-tertiary">Storage</span>
                    <span className="text-bloki-text-secondary">{t.storage}</span>
                  </div>
                  <div className="h-1.5 bg-bloki-bg rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(parseInt(t.storage) * 2, 100)}%` }}
                      transition={{ duration: 0.8, delay: i * 0.06 }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-bloki-text-tertiary">AI Credits</span>
                    <span className="text-bloki-text-secondary">{t.aiCredits.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 bg-bloki-bg rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-secondary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(t.aiCredits / 50, 100)}%` }}
                      transition={{ duration: 0.8, delay: i * 0.06 + 0.1 }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-bloki-border flex items-center justify-between">
                <p className="text-[11px] text-bloki-text-tertiary">Created {t.createdAt}</p>
                <button
                  onClick={() => toast(`Opening ${t.slug}.bloki.io workspace...`)}
                  className="flex items-center gap-1 text-[12px] font-medium text-primary hover:text-primary-600 transition-colors"
                >
                  Open <ExternalLink size={11} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <CreateTenantModal open={showCreate} onClose={() => setShowCreate(false)} />
    </motion.div>
  )
}
