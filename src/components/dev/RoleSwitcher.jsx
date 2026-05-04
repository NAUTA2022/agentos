import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronUp, Check, Zap } from 'lucide-react'
import { useUIStore } from '@/stores/uiStore'

const ROLES = [
  {
    id: 'tenant',
    label: 'Inquilino',
    sub: 'Arrienda / compra',
    emoji: '🏠',
    route: '/tenant/portal',
    color: 'bg-blue-500',
    match: '/tenant',
  },
  {
    id: 'agent',
    label: 'Agente / Vendedor',
    sub: 'Gestiona propiedades',
    emoji: '🧑‍💼',
    route: '/app/dashboard',
    color: 'bg-primary',
    match: '/app',
  },
  {
    id: 'owner',
    label: 'Dueño / Admin',
    sub: 'Administra el workspace',
    emoji: '👔',
    route: '/app/settings',
    color: 'bg-violet-500',
    match: '/app/settings',
  },
  {
    id: 'superadmin',
    label: 'Super Admin',
    sub: 'Control de plataforma',
    emoji: '⚡',
    route: '/admin/dashboard',
    color: 'bg-zinc-800',
    match: '/admin',
  },
]

function getActiveRole(pathname) {
  if (pathname.startsWith('/tenant')) return 'tenant'
  if (pathname.startsWith('/admin'))  return 'superadmin'
  if (pathname.startsWith('/app/settings')) return 'owner'
  if (pathname.startsWith('/app'))    return 'agent'
  return null
}

export default function RoleSwitcher() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { currentRole, setCurrentRole } = useUIStore()
  // Use stored role as source of truth; fall back to URL detection if not set
  const activeId = currentRole || getActiveRole(pathname) || 'owner'
  const active = ROLES.find(r => r.id === activeId) || ROLES[1]

  // Sync store role on initial load for unambiguous routes (tenant / admin).
  // For /app/* routes, the store already holds the correct role from handleSelect.
  useEffect(() => {
    if (pathname.startsWith('/tenant')) setCurrentRole('tenant')
    else if (pathname.startsWith('/admin')) setCurrentRole('superadmin')
  }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSelect = (role) => {
    setOpen(false)
    // Map RoleSwitcher id to sidebar role key
    const sidebarRole = role.id === 'agent' ? 'agent'
      : role.id === 'owner' ? 'owner'
      : role.id === 'superadmin' ? 'superadmin'
      : 'tenant'
    setCurrentRole(sidebarRole)
    navigate(role.route)
  }

  return (
    <div className="fixed bottom-5 left-5 z-[90]">
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[-1]"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="absolute bottom-full mb-2 left-0 w-64 bg-white rounded-2xl shadow-float border border-bloki-border overflow-hidden"
            >
              {/* Header */}
              <div className="px-4 py-3 border-b border-bloki-border bg-bloki-bg">
                <div className="flex items-center gap-2">
                  <Zap size={11} className="text-amber-500" />
                  <p className="text-[10px] font-bold text-bloki-text-tertiary uppercase tracking-widest">Vista provisional</p>
                </div>
                <p className="text-[11px] text-bloki-text-tertiary mt-0.5">Cambia entre tipos de usuario</p>
              </div>

              {/* Role list */}
              <div className="py-1.5">
                {ROLES.map((role) => {
                  const isActive = role.id === activeId
                  return (
                    <motion.button
                      key={role.id}
                      whileHover={{ x: 2 }}
                      onClick={() => handleSelect(role)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                        isActive ? 'bg-primary-50' : 'hover:bg-bloki-bg'
                      }`}
                    >
                      {/* Color dot */}
                      <div className={`w-8 h-8 rounded-xl ${role.color} flex items-center justify-center text-[16px] flex-shrink-0`}>
                        {role.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-[13px] font-semibold leading-tight ${isActive ? 'text-primary' : 'text-bloki-text-primary'}`}>
                          {role.label}
                        </p>
                        <p className="text-[11px] text-bloki-text-tertiary mt-0.5">{role.sub}</p>
                      </div>
                      {isActive && (
                        <Check size={14} className="text-primary flex-shrink-0" />
                      )}
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Trigger pill */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen(p => !p)}
        className="flex items-center gap-2 pl-2.5 pr-3 py-2 rounded-2xl bg-white border border-bloki-border shadow-md hover:shadow-lg transition-shadow"
      >
        <div className={`w-6 h-6 rounded-lg ${active.color} flex items-center justify-center text-[12px]`}>
          {active.emoji}
        </div>
        <div className="text-left">
          <p className="text-[11px] font-bold text-bloki-text-primary leading-tight">{active.label}</p>
          <p className="text-[9px] text-bloki-text-tertiary leading-tight">Cambiar vista</p>
        </div>
        <motion.div animate={{ rotate: open ? 0 : 180 }} transition={{ duration: 0.2 }}>
          <ChevronUp size={12} className="text-bloki-text-tertiary" />
        </motion.div>
      </motion.button>
    </div>
  )
}
