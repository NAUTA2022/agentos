import { useState } from 'react'
import { motion } from 'framer-motion'
import { DollarSign, Home, AlertCircle, TrendingUp, Plus, Phone, Mail, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import KPICard from '@/components/ui/KPICard'
import Modal from '@/components/ui/Modal'
import TableScroll from '@/components/ui/TableScroll'
import { useAppStore } from '@/stores/appStore'
import { formatCurrency } from '@/lib/utils'

function AddLeaseModal({ open, onClose }) {
  const { addLease } = useAppStore()
  const [form, setForm] = useState({ property: '', tenant: '', email: '', phone: '', rent: '', due: '', status: 'pending', startDate: '' })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.property || !form.tenant || !form.rent) { toast.error('Property, tenant and rent are required'); return }
    addLease({ property: form.property, tenant: form.tenant, email: form.email, phone: form.phone, rent: Number(form.rent), due: form.due || '2024-12-01', status: form.status, months: 0, startDate: form.startDate || new Date().toISOString().split('T')[0] })
    toast.success('Lease added successfully!')
    setForm({ property: '', tenant: '', email: '', phone: '', rent: '', due: '', status: 'pending', startDate: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Lease" subtitle="Register a new rental agreement"
      footer={<div className="flex justify-between"><Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button><Button variant="primary" size="sm" onClick={handleSubmit}>Add Lease</Button></div>}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Property *</label>
          <input className="bloki-input w-full" placeholder="e.g. Studio Reforma 222" value={form.property} onChange={e => upd('property', e.target.value)} />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Tenant Name *</label>
          <input className="bloki-input w-full" placeholder="e.g. Patricia Luna" value={form.tenant} onChange={e => upd('tenant', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Email</label>
            <input className="bloki-input w-full" type="email" placeholder="tenant@email.com" value={form.email} onChange={e => upd('email', e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Phone</label>
            <input className="bloki-input w-full" placeholder="+52 55 ..." value={form.phone} onChange={e => upd('phone', e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Monthly Rent (MXN) *</label>
            <input className="bloki-input w-full" type="number" placeholder="28000" value={form.rent} onChange={e => upd('rent', e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Status</label>
            <select className="bloki-input w-full" value={form.status} onChange={e => upd('status', e.target.value)}>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Start Date</label>
            <input className="bloki-input w-full" type="date" value={form.startDate} onChange={e => upd('startDate', e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Payment Due</label>
            <input className="bloki-input w-full" type="date" value={form.due} onChange={e => upd('due', e.target.value)} />
          </div>
        </div>
      </div>
    </Modal>
  )
}

function LeaseDetailModal({ lease, onClose }) {
  const { updateLease } = useAppStore()
  if (!lease) return null

  const statusColors = {
    paid: 'bg-emerald-50 text-emerald-700',
    overdue: 'bg-red-50 text-red-600',
    pending: 'bg-amber-50 text-amber-700',
  }

  const markAsPaid = () => {
    updateLease(lease.id, { status: 'paid' })
    toast.success('Marked as paid!')
    onClose()
  }

  return (
    <Modal open={!!lease} onClose={onClose} title="Lease Details" size="md"
      footer={
        <div className="flex justify-between items-center">
          {lease.status !== 'paid' && (
            <Button variant="primary" size="sm" onClick={markAsPaid}>Mark as Paid</Button>
          )}
          <Button variant="ghost" size="sm" onClick={onClose} className="ml-auto">Close</Button>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[18px] font-bold text-bloki-text-primary font-heading">{lease.property}</h3>
            <p className="text-[13px] text-bloki-text-tertiary mt-0.5">Started {lease.startDate} · {lease.months} months</p>
          </div>
          <span className={`px-3 py-1 rounded-pill text-[12px] font-semibold ${statusColors[lease.status] || 'bg-bloki-bg text-bloki-text-secondary'}`}>{lease.status}</span>
        </div>

        <div className="p-4 rounded-2xl bg-bloki-bg">
          <p className="text-[12px] text-bloki-text-tertiary mb-1">Monthly Rent</p>
          <p className="text-[28px] font-bold font-heading text-bloki-text-primary">{formatCurrency(lease.rent, 'MXN')}</p>
          <p className="text-[12px] text-bloki-text-tertiary mt-1">Due {lease.due}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-bloki-bg">
            <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[13px] font-bold">{lease.tenant?.charAt(0)}</div>
            <div className="flex-1">
              <p className="text-[14px] font-semibold text-bloki-text-primary">{lease.tenant}</p>
              <p className="text-[11px] text-bloki-text-tertiary">Tenant</p>
            </div>
          </div>
          {lease.email && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bloki-bg transition-colors">
              <Mail size={15} className="text-bloki-text-tertiary" />
              <span className="text-[13px] text-bloki-text-secondary">{lease.email}</span>
              <button onClick={() => { navigator.clipboard?.writeText(lease.email); toast.success('Email copied!') }} className="ml-auto text-[11px] text-primary font-medium">Copy</button>
            </div>
          )}
          {lease.phone && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bloki-bg transition-colors">
              <Phone size={15} className="text-bloki-text-tertiary" />
              <span className="text-[13px] text-bloki-text-secondary">{lease.phone}</span>
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}

export default function RentPage() {
  const { leases } = useAppStore()
  const [showAddLease, setShowAddLease] = useState(false)
  const [selectedLease, setSelectedLease] = useState(null)

  const totalMonthlyIncome = leases.filter(l => l.status === 'paid').reduce((acc, l) => acc + l.rent, 0)
  const overdueCount = leases.filter(l => l.status === 'overdue').length
  const avgMonths = leases.length ? (leases.reduce((acc, l) => acc + l.months, 0) / leases.length).toFixed(1) : 0

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title="Rent Management"
        subtitle="Track payments, leases and tenant activity"
        actions={<Button variant="primary" size="sm" icon={Plus} onClick={() => setShowAddLease(true)}>Add Lease</Button>}
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:gap-4 mb-6 lg:mb-8">
        <KPICard label="Monthly Income" value={totalMonthlyIncome} change={8.2} prefix="$" icon={DollarSign} color="emerald" />
        <KPICard label="Active Leases" value={leases.length} change={2.1} icon={Home} color="primary" />
        <KPICard label="Overdue" value={overdueCount} change={overdueCount > 0 ? 50 : -100} icon={AlertCircle} color="rose" />
        <KPICard label="Avg Lease Duration" value={Number(avgMonths)} change={5.3} suffix=" mo" icon={TrendingUp} color="secondary" decimals={1} />
      </div>

      <div className="bloki-card overflow-hidden">
        <div className="px-4 lg:px-6 py-4 border-b border-bloki-border flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-bloki-text-primary">Active Leases</h2>
          <Button variant="ghost" size="sm" icon={Calendar} onClick={() => toast.success('Export ready! Check your downloads.')}>Export</Button>
        </div>
        <TableScroll>
          <table className="w-full">
            <thead>
              <tr className="border-b border-bloki-border">
                {['Property', 'Tenant', 'Monthly Rent', 'Due Date', 'Status', 'Months', ''].map(h => (
                  <th key={h} className="text-left px-4 lg:px-6 py-3.5 text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leases.map((r, i) => (
                <motion.tr
                  key={r.id}
                  className="data-table-row cursor-pointer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedLease(r)}
                >
                  <td className="px-4 lg:px-6 py-4 text-[13px] font-medium text-bloki-text-primary whitespace-nowrap">{r.property}</td>
                  <td className="px-4 lg:px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0">{r.tenant?.charAt(0)}</div>
                      <span className="text-[13px] text-bloki-text-secondary whitespace-nowrap">{r.tenant}</span>
                    </div>
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-[13px] font-semibold text-bloki-text-primary whitespace-nowrap">{formatCurrency(r.rent, 'MXN')}</td>
                  <td className="px-4 lg:px-6 py-4 text-[13px] text-bloki-text-secondary whitespace-nowrap">{r.due}</td>
                  <td className="px-4 lg:px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold whitespace-nowrap ${r.status === 'paid' ? 'bg-emerald-50 text-emerald-700' : r.status === 'overdue' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-700'}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-[13px] text-bloki-text-tertiary whitespace-nowrap">{r.months} mo</td>
                  <td className="px-4 lg:px-6 py-4">
                    <button className="text-[12px] font-medium text-primary hover:text-primary-600 whitespace-nowrap" onClick={e => { e.stopPropagation(); setSelectedLease(r) }}>View →</button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </TableScroll>
      </div>

      <AddLeaseModal open={showAddLease} onClose={() => setShowAddLease(false)} />
      <LeaseDetailModal lease={selectedLease} onClose={() => setSelectedLease(null)} />
    </motion.div>
  )
}
