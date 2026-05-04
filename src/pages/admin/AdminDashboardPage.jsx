import { motion } from 'framer-motion'
import { Building, Users, DollarSign, Cpu, ArrowRight } from 'lucide-react'
import KPICard from '@/components/ui/KPICard'
import TableScroll from '@/components/ui/TableScroll'
import { MOCK_TENANTS } from '@/lib/mockData'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboardPage() {
  const navigate = useNavigate()
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[20px] lg:text-h3 font-heading font-bold text-bloki-text-primary">Super Admin Overview</h1>
        <p className="text-bloki-text-secondary mt-1">Platform health and tenant metrics</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:gap-4 mb-6 lg:mb-8">
        <KPICard label="Active Tenants" value={4} change={25} icon={Building} color="primary" />
        <KPICard label="Total Agents" value={55} change={12} icon={Users} color="secondary" />
        <KPICard label="MRR" value={3400} change={18.5} prefix="$" icon={DollarSign} color="emerald" />
        <KPICard label="AI Credits Used" value={8420} change={32} icon={Cpu} color="amber" />
      </div>

      <div className="bloki-card overflow-hidden">
        <div className="px-4 lg:px-6 py-4 border-b border-bloki-border">
          <h2 className="text-[15px] font-semibold">Tenant Overview</h2>
        </div>
        <TableScroll>
          <table className="w-full">
            <thead><tr className="border-b border-bloki-border">{['Tenant','Plan','Status','Agents','Properties','Revenue',''].map(h=><th key={h} className="text-left px-4 lg:px-6 py-3.5 text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider whitespace-nowrap">{h}</th>)}</tr></thead>
            <tbody>
              {MOCK_TENANTS.map((t,i) => (
                <motion.tr key={t.id} className="data-table-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i*0.05 }}>
                  <td className="px-4 lg:px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">{t.name.charAt(0)}</div>
                      <div><p className="text-[13px] font-semibold text-bloki-text-primary whitespace-nowrap">{t.name}</p><p className="text-[11px] text-bloki-text-tertiary">{t.slug}</p></div>
                    </div>
                  </td>
                  <td className="px-4 lg:px-6 py-4"><span className="px-2.5 py-1 rounded-pill text-[11px] font-semibold bg-bloki-bg text-bloki-text-secondary capitalize whitespace-nowrap">{t.plan}</span></td>
                  <td className="px-4 lg:px-6 py-4"><span className={`px-2.5 py-1 rounded-pill text-[11px] font-semibold whitespace-nowrap ${t.status==='active'?'bg-emerald-50 text-emerald-700':t.status==='suspended'?'bg-red-50 text-red-600':'bg-amber-50 text-amber-700'}`}>{t.status}</span></td>
                  <td className="px-4 lg:px-6 py-4 text-[13px] text-bloki-text-secondary">{t.agents}</td>
                  <td className="px-4 lg:px-6 py-4 text-[13px] text-bloki-text-secondary">{t.properties}</td>
                  <td className="px-4 lg:px-6 py-4 text-[13px] font-semibold text-bloki-text-primary whitespace-nowrap">${t.revenue}/mo</td>
                  <td className="px-4 lg:px-6 py-4">
                    <button
                      onClick={() => navigate('/admin/tenants')}
                      className="flex items-center gap-1 text-[12px] font-medium text-primary hover:text-primary-600 whitespace-nowrap transition-colors group"
                    >
                      Manage
                      <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </TableScroll>
      </div>
    </motion.div>
  )
}
