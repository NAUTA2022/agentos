import { motion } from 'framer-motion'
import { Shield, Check, Minus } from 'lucide-react'
import TableScroll from '@/components/ui/TableScroll'

const ROLES = ['Super Admin', 'Admin', 'Agent', 'Viewer']
const PERMISSIONS = [
  { group: 'Properties', items: ['View', 'Create', 'Edit', 'Delete', 'Publish'] },
  { group: 'CRM', items: ['View Leads', 'Create Leads', 'Edit Leads', 'Delete Leads'] },
  { group: 'Contracts', items: ['View', 'Create', 'Sign', 'Delete'] },
  { group: 'Analytics', items: ['View Own', 'View Team', 'Export'] },
  { group: 'Admin', items: ['Manage Users', 'Billing', 'API Keys', 'Audit Logs'] },
]

const MATRIX = {
  'Super Admin': true,
  'Admin': (g, p) => !['Delete', 'API Keys', 'Billing'].some(x => p.includes(x)),
  'Agent': (g, p) => ['View', 'Create'].some(x => p.startsWith(x)) && g !== 'Admin',
  'Viewer': (g, p) => p.startsWith('View'),
}

function hasPermission(role, group, permission) {
  const v = MATRIX[role]
  if (v === true) return true
  if (typeof v === 'function') return v(group, permission)
  return false
}

export default function RolesPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[20px] lg:text-h3 font-heading font-bold">Roles & Permissions</h1>
        <p className="text-bloki-text-secondary mt-1">Define what each role can access and modify</p>
      </div>

      <div className="bloki-card overflow-hidden">
        <TableScroll>
        <table className="w-full">
          <thead>
            <tr className="border-b border-bloki-border">
              <th className="text-left px-6 py-4 text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider w-48">Permission</th>
              {ROLES.map(role => (
                <th key={role} className="px-4 py-4 text-center">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${role === 'Super Admin' ? 'bg-primary-50' : 'bg-bloki-bg'}`}>
                      <Shield size={15} className={role === 'Super Admin' ? 'text-primary' : 'text-bloki-text-tertiary'} />
                    </div>
                    <span className="text-[12px] font-semibold text-bloki-text-primary">{role}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERMISSIONS.map(({ group, items }) => (
              <>
                <tr key={`g-${group}`} className="bg-bloki-bg/50">
                  <td colSpan={ROLES.length + 1} className="px-6 py-2.5">
                    <span className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-widest">{group}</span>
                  </td>
                </tr>
                {items.map((perm) => (
                  <tr key={`${group}-${perm}`} className="border-b border-bloki-border">
                    <td className="px-6 py-3 text-[13px] text-bloki-text-secondary">{perm}</td>
                    {ROLES.map(role => {
                      const has = hasPermission(role, group, perm)
                      return (
                        <td key={role} className="px-4 py-3 text-center">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto ${has ? 'bg-emerald-100' : 'bg-bloki-bg'}`}>
                            {has ? <Check size={12} className="text-emerald-600" /> : <Minus size={12} className="text-bloki-text-tertiary" />}
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </>
            ))}
          </tbody>
        </table>
        </TableScroll>
      </div>
    </motion.div>
  )
}
