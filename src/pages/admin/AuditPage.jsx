import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ClipboardList, Filter, Download, X } from 'lucide-react'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import TableScroll from '@/components/ui/TableScroll'

const LOGS = [
  { id: 'al1', user: 'admin@bloki.io', action: 'CREATE', resource: 'Tenant: Casas Premium', ip: '187.123.45.67', time: '2024-11-15 14:32:01', severity: 'info' },
  { id: 'al2', user: 'alejandro@bloki.io', action: 'UPDATE', resource: 'Property: Penthouse 42A', ip: '200.12.34.56', time: '2024-11-15 13:21:44', severity: 'info' },
  { id: 'al3', user: 'admin@bloki.io', action: 'DELETE', resource: 'User: test@example.com', ip: '187.123.45.67', time: '2024-11-15 11:05:33', severity: 'warning' },
  { id: 'al4', user: 'sofia@bloki.io', action: 'LOGIN', resource: 'Auth', ip: '189.45.67.89', time: '2024-11-15 10:00:12', severity: 'info' },
  { id: 'al5', user: 'unknown', action: 'FAILED_LOGIN', resource: 'Auth — 3 attempts', ip: '45.12.34.56', time: '2024-11-15 09:44:22', severity: 'error' },
  { id: 'al6', user: 'admin@bloki.io', action: 'UPDATE', resource: 'API Key: OpenAI', ip: '187.123.45.67', time: '2024-11-14 22:11:05', severity: 'warning' },
  { id: 'al7', user: 'carlos@bloki.io', action: 'CREATE', resource: 'Contract: Penthouse 42A', ip: '192.168.1.44', time: '2024-11-14 18:30:55', severity: 'info' },
  { id: 'al8', user: 'ana@bloki.io', action: 'UPDATE', resource: 'Client: Carmen Elizondo', ip: '200.55.12.34', time: '2024-11-14 16:20:10', severity: 'info' },
]

const SEV_COLORS = { info: 'bg-blue-50 text-blue-600', warning: 'bg-amber-50 text-amber-700', error: 'bg-red-50 text-red-600' }
const ACTION_COLORS = { CREATE: 'bg-emerald-50 text-emerald-700', UPDATE: 'bg-amber-50 text-amber-700', DELETE: 'bg-red-50 text-red-600', LOGIN: 'bg-blue-50 text-blue-600', FAILED_LOGIN: 'bg-red-50 text-red-700' }

const ACTIONS = ['All', 'CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'FAILED_LOGIN']
const SEVERITIES = ['All', 'info', 'warning', 'error']

export default function AuditPage() {
  const [showFilters, setShowFilters] = useState(false)
  const [filterAction, setFilterAction] = useState('All')
  const [filterSeverity, setFilterSeverity] = useState('All')
  const [filterUser, setFilterUser] = useState('')

  const filtered = LOGS.filter(log => {
    const matchAction = filterAction === 'All' || log.action === filterAction
    const matchSeverity = filterSeverity === 'All' || log.severity === filterSeverity
    const matchUser = !filterUser || log.user.toLowerCase().includes(filterUser.toLowerCase())
    return matchAction && matchSeverity && matchUser
  })

  const hasActiveFilters = filterAction !== 'All' || filterSeverity !== 'All' || filterUser

  const clearFilters = () => {
    setFilterAction('All')
    setFilterSeverity('All')
    setFilterUser('')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-start justify-between mb-6 lg:mb-8 gap-4">
        <div>
          <h1 className="text-[20px] lg:text-h3 font-heading font-bold">Audit Logs</h1>
          <p className="text-bloki-text-secondary mt-1">Full activity trail across all tenants</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Button
            variant={showFilters || hasActiveFilters ? 'primary' : 'secondary'}
            size="sm"
            icon={Filter}
            onClick={() => setShowFilters(!showFilters)}
          >
            <span className="hidden sm:inline">Filter</span>
            {hasActiveFilters && <span className="ml-1 w-4 h-4 rounded-full bg-white/30 text-[10px] font-bold flex items-center justify-center">{[filterAction !== 'All', filterSeverity !== 'All', !!filterUser].filter(Boolean).length}</span>}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            icon={Download}
            onClick={() => toast.success(`Exported ${filtered.length} log entries`)}
          >
            <span className="hidden sm:inline">Export</span>
          </Button>
        </div>
      </div>

      {/* Filter panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            className="bloki-card p-4 mb-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-[13px] font-semibold text-bloki-text-primary">Filters</p>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="flex items-center gap-1 text-[12px] text-bloki-text-tertiary hover:text-red-500 transition-colors">
                  <X size={12} /> Clear all
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex-1 min-w-[160px]">
                <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-1.5">User</label>
                <input className="bloki-input w-full text-[13px]" placeholder="Filter by email..." value={filterUser} onChange={e => setFilterUser(e.target.value)} />
              </div>
              <div className="flex-1 min-w-[140px]">
                <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-1.5">Action</label>
                <select className="bloki-input w-full text-[13px]" value={filterAction} onChange={e => setFilterAction(e.target.value)}>
                  {ACTIONS.map(a => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div className="flex-1 min-w-[140px]">
                <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-1.5">Severity</label>
                <select className="bloki-input w-full text-[13px]" value={filterSeverity} onChange={e => setFilterSeverity(e.target.value)}>
                  {SEVERITIES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <p className="text-[12px] text-bloki-text-tertiary mt-3">
              Showing {filtered.length} of {LOGS.length} entries
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bloki-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <ClipboardList size={28} className="text-bloki-text-tertiary mx-auto mb-3 opacity-40" />
            <p className="text-[14px] text-bloki-text-tertiary">No logs match your filters</p>
            <button onClick={clearFilters} className="mt-2 text-[13px] text-primary hover:underline">Clear filters</button>
          </div>
        ) : (
          <TableScroll>
            <table className="w-full">
              <thead>
                <tr className="border-b border-bloki-border">
                  {['User', 'Action', 'Resource', 'IP Address', 'Severity', 'Timestamp'].map(h => (
                    <th key={h} className="text-left px-4 lg:px-6 py-3.5 text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {filtered.map((log, i) => (
                    <motion.tr
                      key={log.id}
                      className="data-table-row"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <td className="px-4 lg:px-6 py-3.5 text-[13px] font-medium text-bloki-text-primary whitespace-nowrap">{log.user}</td>
                      <td className="px-4 lg:px-6 py-3.5">
                        <span className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold whitespace-nowrap ${ACTION_COLORS[log.action] || 'bg-bloki-bg text-bloki-text-secondary'}`}>{log.action}</span>
                      </td>
                      <td className="px-4 lg:px-6 py-3.5 text-[13px] text-bloki-text-secondary whitespace-nowrap">{log.resource}</td>
                      <td className="px-4 lg:px-6 py-3.5 text-[12px] text-bloki-text-tertiary font-mono whitespace-nowrap">{log.ip}</td>
                      <td className="px-4 lg:px-6 py-3.5">
                        <span className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold whitespace-nowrap ${SEV_COLORS[log.severity]}`}>{log.severity}</span>
                      </td>
                      <td className="px-4 lg:px-6 py-3.5 text-[12px] text-bloki-text-tertiary font-mono whitespace-nowrap">{log.time}</td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </TableScroll>
        )}
      </div>
    </motion.div>
  )
}
