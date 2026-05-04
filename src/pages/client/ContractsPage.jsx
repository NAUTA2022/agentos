import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Plus, Check, ChevronRight, Building2, Users, DollarSign, Calendar, Pen, Eye, Download, X } from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import TableScroll from '@/components/ui/TableScroll'
import { formatCurrency } from '@/lib/utils'

const STEPS = [
  { id: 1, label: 'Contract Type', icon: FileText },
  { id: 2, label: 'Parties', icon: Users },
  { id: 3, label: 'Property', icon: Building2 },
  { id: 4, label: 'Terms', icon: DollarSign },
  { id: 5, label: 'Schedule', icon: Calendar },
  { id: 6, label: 'Review & Sign', icon: Pen },
]

const INITIAL_CONTRACTS = [
  { id: 'ct1', type: 'Sale', property: 'Penthouse 42A — Polanco', buyer: 'Roberto Mendoza', seller: 'Inmo Corp', value: 4200000, status: 'signed', date: '2024-11-10' },
  { id: 'ct2', type: 'Lease', property: 'Studio Reforma 222', buyer: 'Patricia Luna', seller: 'José Reyes', value: 28000, status: 'pending_signature', date: '2024-11-14' },
  { id: 'ct3', type: 'Sale', property: 'Casa Colonial Coyoacán', buyer: 'Carmen Elizondo', seller: 'Mario G.', value: 5600000, status: 'draft', date: '2024-11-15' },
]

const CONTRACT_PROPERTIES = ['Penthouse 42A — Polanco', 'Villa Los Pinos — Lomas', 'Studio Reforma 222', 'Torre Ángel PH-3', 'Casa Colonial — Coyoacán']

function WizardModal({ onClose }) {
  const [step, setStep] = useState(1)
  const [type, setType] = useState(null)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [parties, setParties] = useState({ buyer: '', buyerEmail: '', seller: '', sellerEmail: '' })
  const [terms, setTerms] = useState({ value: '', deposit: '10%', start: '', end: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSendForSignature = async () => {
    setSending(true)
    await new Promise(r => setTimeout(r, 1800))
    setSending(false)
    setSent(true)
    await new Promise(r => setTimeout(r, 1200))
    toast.success('Contract sent for signature! Both parties notified.')
    onClose()
  }

  const handlePreviewPDF = () => {
    toast.success('Generating PDF preview...')
    setTimeout(() => toast('PDF preview ready — would open in a new tab'), 1200)
  }

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative bg-white sm:rounded-card shadow-float w-full sm:max-w-3xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col rounded-t-[28px]"
        initial={{ scale: 0.94, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 40 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      >
        {/* Drag handle mobile */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-bloki-border-md" />
        </div>

        {/* Steps header */}
        <div className="px-5 lg:px-8 pt-5 pb-4 border-b border-bloki-border flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-widest">New Contract</p>
            <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
              <X size={14} />
            </button>
          </div>
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => step > s.id && setStep(s.id)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold transition-all duration-300 ${step > s.id ? 'bg-emerald-500 text-white cursor-pointer hover:bg-emerald-600' : step === s.id ? 'bg-primary text-white shadow-glow-primary' : 'bg-bloki-bg text-bloki-text-tertiary'}`}
                >
                  {step > s.id ? <Check size={12} /> : s.id}
                </button>
                <span className={`text-[11px] font-medium hidden md:block whitespace-nowrap ${step === s.id ? 'text-bloki-text-primary' : 'text-bloki-text-tertiary'}`}>{s.label}</span>
                {i < STEPS.length - 1 && <div className={`w-4 lg:w-8 h-px transition-colors duration-500 ${step > s.id ? 'bg-emerald-500' : 'bg-bloki-border'}`} />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 lg:p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <h2 className="text-[18px] lg:text-h4 font-heading font-bold mb-1.5">Select Contract Type</h2>
                <p className="text-bloki-text-secondary mb-5 text-[14px]">Choose the type of agreement you want to create.</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'sale', label: 'Sale Agreement', desc: 'Property purchase & transfer', icon: Building2 },
                    { id: 'lease', label: 'Lease Contract', desc: 'Rental agreement', icon: Calendar },
                    { id: 'listing', label: 'Listing Agreement', desc: 'Agency representation', icon: FileText },
                  ].map((t) => (
                    <button key={t.id} onClick={() => setType(t.id)} className={`p-4 lg:p-5 rounded-2xl border-2 text-left transition-all duration-200 ${type === t.id ? 'border-primary bg-primary-50' : 'border-bloki-border hover:border-bloki-border-md hover:bg-bloki-bg'}`}>
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${type === t.id ? 'bg-primary text-white' : 'bg-bloki-bg text-bloki-text-secondary'}`}><t.icon size={16} /></div>
                      <p className="font-semibold text-[13px] lg:text-[14px] text-bloki-text-primary">{t.label}</p>
                      <p className="text-[11px] lg:text-[12px] text-bloki-text-secondary mt-1">{t.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <h2 className="text-[18px] lg:text-h4 font-heading font-bold mb-1.5">Parties Involved</h2>
                <p className="text-bloki-text-secondary mb-5 text-[14px]">Add buyer/seller or tenant/landlord details.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">{type === 'lease' ? 'Tenant' : 'Buyer'}</p>
                    <input className="bloki-input w-full" placeholder="Full name" value={parties.buyer} onChange={e => setParties(p => ({ ...p, buyer: e.target.value }))} />
                    <input className="bloki-input w-full" type="email" placeholder="Email address" value={parties.buyerEmail} onChange={e => setParties(p => ({ ...p, buyerEmail: e.target.value }))} />
                    <input className="bloki-input w-full" placeholder="Phone number" />
                    <input className="bloki-input w-full" placeholder="RFC / Tax ID" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">{type === 'lease' ? 'Landlord' : 'Seller'}</p>
                    <input className="bloki-input w-full" placeholder="Full name" value={parties.seller} onChange={e => setParties(p => ({ ...p, seller: e.target.value }))} />
                    <input className="bloki-input w-full" type="email" placeholder="Email address" value={parties.sellerEmail} onChange={e => setParties(p => ({ ...p, sellerEmail: e.target.value }))} />
                    <input className="bloki-input w-full" placeholder="Phone number" />
                    <input className="bloki-input w-full" placeholder="RFC / Tax ID" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <h2 className="text-[18px] lg:text-h4 font-heading font-bold mb-1.5">Select Property</h2>
                <p className="text-bloki-text-secondary mb-5 text-[14px]">Link this contract to a property listing.</p>
                <div className="space-y-3">
                  {CONTRACT_PROPERTIES.map((p) => (
                    <button
                      key={p}
                      onClick={() => setSelectedProperty(p)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${selectedProperty === p ? 'border-primary bg-primary-50' : 'border-bloki-border hover:border-bloki-border-md hover:bg-bloki-bg'}`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${selectedProperty === p ? 'bg-primary text-white' : 'bg-bloki-bg text-bloki-text-secondary'}`}>
                        <Building2 size={16} />
                      </div>
                      <p className="text-[14px] font-medium text-bloki-text-primary flex-1">{p}</p>
                      {selectedProperty === p && <Check size={16} className="text-primary flex-shrink-0" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {(step === 4 || step === 5) && (
              <motion.div key={`step${step}`} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <h2 className="text-[18px] lg:text-h4 font-heading font-bold mb-1.5">
                  {step === 4 ? 'Contract Terms' : 'Payment Schedule'}
                </h2>
                <p className="text-bloki-text-secondary mb-5 text-[14px]">
                  {step === 4 ? 'Define the price, deposit and conditions.' : 'Set payment dates and schedule.'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {step === 4 ? (
                    <>
                      <div>
                        <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-2">Contract Value (MXN)</label>
                        <input className="bloki-input w-full" type="number" placeholder="4200000" value={terms.value} onChange={e => setTerms(t => ({ ...t, value: e.target.value }))} />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-2">Deposit</label>
                        <input className="bloki-input w-full" placeholder="10%" value={terms.deposit} onChange={e => setTerms(t => ({ ...t, deposit: e.target.value }))} />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-2">Start Date</label>
                        <input type="date" className="bloki-input w-full" value={terms.start} onChange={e => setTerms(t => ({ ...t, start: e.target.value }))} />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-2">End Date</label>
                        <input type="date" className="bloki-input w-full" value={terms.end} onChange={e => setTerms(t => ({ ...t, end: e.target.value }))} />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-2">Payment Day</label>
                        <select className="bloki-input w-full">
                          {[1, 5, 10, 15, 20, 25].map(d => <option key={d}>Day {d} of each month</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-2">Payment Method</label>
                        <select className="bloki-input w-full">
                          {['Bank Transfer', 'Cash', 'Check', 'Crypto'].map(m => <option key={m}>{m}</option>)}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-2">Additional Notes</label>
                        <textarea className="bloki-input w-full resize-none h-24" placeholder="Late payment penalties, grace periods, etc." />
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div key="step6" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                {sent ? (
                  <motion.div className="flex flex-col items-center py-8 text-center" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                      <Check size={28} className="text-emerald-600" />
                    </div>
                    <h2 className="text-[20px] font-heading font-bold text-bloki-text-primary mb-2">Contract Sent!</h2>
                    <p className="text-[14px] text-bloki-text-secondary">Both parties have been notified via email to sign the contract.</p>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-[18px] lg:text-h4 font-heading font-bold mb-1.5">Review & Sign</h2>
                    <p className="text-bloki-text-secondary mb-5 text-[14px]">Review all details before sending for signature.</p>
                    <div className="p-5 rounded-2xl bg-bloki-bg border border-bloki-border space-y-3 mb-5">
                      {[
                        ['Type', type ? type.charAt(0).toUpperCase() + type.slice(1) + ' Agreement' : 'Sale Agreement'],
                        ['Property', selectedProperty || 'Not selected'],
                        [type === 'lease' ? 'Tenant' : 'Buyer', parties.buyer || 'Not entered'],
                        [type === 'lease' ? 'Landlord' : 'Seller', parties.seller || 'Not entered'],
                        ['Value', terms.value ? formatCurrency(Number(terms.value), 'MXN') : 'Not entered'],
                        ['Deposit', terms.deposit || '10%'],
                        ['Start Date', terms.start || 'Not set'],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between items-center text-[13px] lg:text-[14px]">
                          <span className="text-bloki-text-secondary">{k}</span>
                          <span className={`font-semibold ${v === 'Not selected' || v === 'Not entered' || v === 'Not set' ? 'text-bloki-text-tertiary' : 'text-bloki-text-primary'}`}>{v}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button variant="secondary" size="md" icon={Eye} className="flex-1 sm:flex-none" onClick={handlePreviewPDF}>
                        Preview PDF
                      </Button>
                      <Button variant="secondary" size="md" icon={Download} className="flex-1 sm:flex-none" onClick={() => toast.success('Contract downloaded!')}>
                        Download
                      </Button>
                      <Button variant="primary" size="md" icon={sending ? undefined : Pen} className="flex-1" onClick={handleSendForSignature} disabled={sending}>
                        {sending ? (
                          <span className="flex items-center gap-2">
                            <motion.span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
                            Sending...
                          </span>
                        ) : 'Send for Signature'}
                      </Button>
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {!sent && (
          <div className="px-5 lg:px-8 py-4 border-t border-bloki-border flex justify-between items-center flex-shrink-0">
            <Button variant="ghost" size="sm" onClick={step === 1 ? onClose : () => setStep(s => s - 1)}>
              {step === 1 ? 'Cancel' : '← Back'}
            </Button>
            {step < 6 && (
              <Button variant="primary" size="sm" onClick={() => setStep(s => s + 1)} disabled={step === 1 && !type}>
                Continue <ChevronRight size={14} />
              </Button>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

function ContractDetailModal({ contract, onClose }) {
  if (!contract) return null

  const statusColors = {
    signed: 'bg-emerald-50 text-emerald-700',
    pending_signature: 'bg-amber-50 text-amber-700',
    draft: 'bg-bloki-bg text-bloki-text-secondary',
  }

  return (
    <Modal
      open={!!contract}
      onClose={onClose}
      title="Contract Details"
      size="md"
      footer={
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" icon={Download} onClick={() => toast.success('Contract downloaded!')}>Download</Button>
            {contract.status !== 'signed' && (
              <Button variant="secondary" size="sm" icon={Pen} onClick={() => { toast.success('Signature request sent!'); onClose() }}>Send for Signature</Button>
            )}
          </div>
          <Button variant="primary" size="sm" onClick={onClose}>Close</Button>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[18px] font-bold text-bloki-text-primary font-heading">{contract.type} Agreement</h3>
            <p className="text-[13px] text-bloki-text-tertiary mt-0.5">{contract.property}</p>
          </div>
          <span className={`px-3 py-1 rounded-pill text-[12px] font-semibold ${statusColors[contract.status] || 'bg-bloki-bg text-bloki-text-secondary'}`}>
            {contract.status.replace('_', ' ')}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-bloki-bg">
          <p className="text-[11px] text-bloki-text-tertiary mb-1">Contract Value</p>
          <p className="text-[26px] font-bold font-heading text-bloki-text-primary">{formatCurrency(contract.value, 'MXN')}</p>
          <p className="text-[12px] text-bloki-text-tertiary mt-1">Signed {contract.date}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-bloki-bg">
            <p className="text-[11px] text-bloki-text-tertiary mb-2">{contract.type === 'Lease' ? 'Tenant' : 'Buyer'}</p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[11px] font-bold">{contract.buyer?.charAt(0)}</div>
              <p className="text-[13px] font-semibold text-bloki-text-primary">{contract.buyer}</p>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-bloki-bg">
            <p className="text-[11px] text-bloki-text-tertiary mb-2">{contract.type === 'Lease' ? 'Landlord' : 'Seller'}</p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-bloki-border flex items-center justify-center text-bloki-text-secondary text-[11px] font-bold">{contract.seller?.charAt(0)}</div>
              <p className="text-[13px] font-semibold text-bloki-text-primary">{contract.seller}</p>
            </div>
          </div>
        </div>

        {contract.status === 'pending_signature' && (
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-amber-50 border border-amber-100">
            <div className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
            <p className="text-[12px] text-amber-700">Awaiting signature from both parties. Reminder sent 2 days ago.</p>
          </div>
        )}

        {contract.status === 'signed' && (
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-100">
            <Check size={14} className="text-emerald-600 flex-shrink-0" />
            <p className="text-[12px] text-emerald-700">Contract fully executed and archived.</p>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default function ContractsPage() {
  const [showWizard, setShowWizard] = useState(false)
  const [contracts, setContracts] = useState(INITIAL_CONTRACTS)
  const [selectedContract, setSelectedContract] = useState(null)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title="Contracts"
        subtitle={`${contracts.length} agreements · ${contracts.filter(c => c.status === 'signed').length} signed`}
        actions={<Button variant="primary" size="sm" icon={Plus} onClick={() => setShowWizard(true)}>New Contract</Button>}
      />

      <div className="bloki-card overflow-hidden">
        <TableScroll>
          <table className="w-full">
            <thead>
              <tr className="border-b border-bloki-border">
                {['Contract', 'Type', 'Property', 'Value', 'Status', 'Date', ''].map(h => (
                  <th key={h} className="text-left px-4 lg:px-6 py-3.5 text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {contracts.map((c, i) => (
                <motion.tr
                  key={c.id}
                  className="data-table-row cursor-pointer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedContract(c)}
                >
                  <td className="px-4 lg:px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                        <FileText size={14} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-bloki-text-primary whitespace-nowrap">{c.buyer}</p>
                        <p className="text-[11px] text-bloki-text-tertiary">vs. {c.seller}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 lg:px-6 py-4">
                    <span className="px-2.5 py-1 rounded-pill bg-bloki-bg text-[11px] font-medium text-bloki-text-secondary whitespace-nowrap">{c.type}</span>
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-[13px] text-bloki-text-secondary whitespace-nowrap">{c.property}</td>
                  <td className="px-4 lg:px-6 py-4 text-[13px] font-semibold text-bloki-text-primary whitespace-nowrap">{formatCurrency(c.value, 'MXN')}</td>
                  <td className="px-4 lg:px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold whitespace-nowrap ${c.status === 'signed' ? 'bg-emerald-50 text-emerald-700' : c.status === 'pending_signature' ? 'bg-amber-50 text-amber-700' : 'bg-bloki-bg text-bloki-text-secondary'}`}>
                      {c.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-[12px] text-bloki-text-tertiary whitespace-nowrap">{c.date}</td>
                  <td className="px-4 lg:px-6 py-4">
                    <button
                      className="text-[12px] font-medium text-primary hover:text-primary-600 transition-colors whitespace-nowrap"
                      onClick={e => { e.stopPropagation(); setSelectedContract(c) }}
                    >
                      View →
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </TableScroll>
      </div>

      <AnimatePresence>
        {showWizard && <WizardModal onClose={() => setShowWizard(false)} />}
      </AnimatePresence>

      <ContractDetailModal contract={selectedContract} onClose={() => setSelectedContract(null)} />
    </motion.div>
  )
}
