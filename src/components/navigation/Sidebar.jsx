import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, Building2, FileText, DollarSign,
  BarChart3, Calendar, CheckSquare, FolderOpen, MessageSquare,
  Sparkles, ChevronLeft, Settings, HelpCircle, Zap
} from 'lucide-react'
import { useUIStore } from '@/stores/uiStore'
import { useAuthStore } from '@/stores/authStore'
import { LogOut, Settings as SettingsIcon } from 'lucide-react'
import { useMediaQuery } from 'usehooks-ts'
import { cn, getInitials } from '@/lib/utils'

// roles: which roles can see this item
// agent = Vendedor/PM, owner = Dueño/Admin, superadmin = Super Admin
// agent = Vendedor/PM  |  owner = Dueño/Admin  |  superadmin = Super Admin
const NAV_ITEMS = [
  { path: '/app/dashboard',     icon: LayoutDashboard, label: 'Dashboard',     roles: ['agent','owner','superadmin'] },
  { path: '/app/crm',           icon: Users,           label: 'CRM',           roles: ['agent','owner','superadmin'] },
  { path: '/app/properties',    icon: Building2,       label: 'Properties',    roles: ['agent','owner','superadmin'] },
  { path: '/app/contracts',     icon: FileText,        label: 'Contracts',     roles: ['agent','owner','superadmin'] },
  { path: '/app/rent',          icon: DollarSign,      label: 'Rent',          roles: ['owner','superadmin'] },
  { path: '/app/analytics',     icon: BarChart3,       label: 'Analytics',     roles: ['owner','superadmin'] },
  { path: '/app/calendar',      icon: Calendar,        label: 'Calendar',      roles: ['agent','owner','superadmin'] },
  { path: '/app/tasks',         icon: CheckSquare,     label: 'Tasks',         roles: ['agent','owner','superadmin'] },
  { path: '/app/documents',     icon: FolderOpen,      label: 'Documents',     roles: ['agent','owner','superadmin'] },
  { path: '/app/conversations', icon: MessageSquare,   label: 'Conversations', roles: ['agent','owner','superadmin'] },
  { path: '/app/ai',            icon: Sparkles,        label: 'AI Tools',      roles: ['agent','owner','superadmin'] },
]

const BOTTOM_ITEMS = [
  { path: '/app/settings', icon: Settings,   label: 'Settings',    roles: ['agent','owner','superadmin'] },
  { path: '/app/help',     icon: HelpCircle, label: 'Help & Docs', roles: ['agent','owner','superadmin'] },
]


export default function Sidebar() {
  const { sidebarExpanded, toggleSidebar, setSidebarExpanded, currentRole } = useUIStore()
  const { user, logout } = useAuthStore()
  const location = useLocation()
  const navigate = useNavigate()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  // Filter nav items based on current role
  const visibleNav = NAV_ITEMS.filter(item => item.roles.includes(currentRole))
  const visibleBottom = BOTTOM_ITEMS.filter(item => item.roles.includes(currentRole))

  useEffect(() => {
    const handler = (e) => { if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // On mobile: always show labels, always show as full drawer (280px)
  // On desktop: collapsed = 84px, expanded = 280px
  const showLabels = !isDesktop || sidebarExpanded
  const sidebarWidth = isDesktop ? (sidebarExpanded ? 280 : 84) : 280

  // On mobile: hide when collapsed (sidebar is off-screen)
  const sidebarX = !isDesktop && !sidebarExpanded ? -280 : 0

  const closeIfMobile = () => {
    if (!isDesktop) setSidebarExpanded(false)
  }

  return (
    <motion.aside
      className="fixed left-0 top-0 h-full z-40 flex flex-col bg-white shadow-sidebar"
      style={{ borderRight: '1px solid rgba(20,20,20,0.06)', width: sidebarWidth }}
      animate={{ x: sidebarX }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-5 flex-shrink-0" style={{ borderBottom: '1px solid rgba(20,20,20,0.06)' }}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0 shadow-glow-primary">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="2" y="2" width="5.5" height="7.5" rx="1.5" fill="white"/>
              <rect x="10.5" y="2" width="5.5" height="5.5" rx="1.5" fill="white" opacity="0.7"/>
              <rect x="2" y="12" width="14" height="4" rx="1.5" fill="white" opacity="0.5"/>
            </svg>
          </div>
          <AnimatePresence>
            {showLabels && (
              <motion.span
                className="text-[18px] font-heading tracking-tight text-bloki-text-primary"
                style={{ fontWeight: 800 }}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                BLOKI
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Toggle button */}
        {isDesktop ? (
          <AnimatePresence>
            {sidebarExpanded && (
              <motion.button
                className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg hover:text-bloki-text-primary transition-all duration-200"
                onClick={toggleSidebar}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft size={16} />
              </motion.button>
            )}
          </AnimatePresence>
        ) : (
          <button
            className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-all"
            onClick={() => setSidebarExpanded(false)}
          >
            <ChevronLeft size={16} />
          </button>
        )}

        {/* Desktop collapsed: expand button */}
        {isDesktop && !sidebarExpanded && (
          <motion.button
            className="absolute -right-3 top-[72px] w-6 h-6 rounded-full bg-white border border-bloki-border shadow-soft flex items-center justify-center text-bloki-text-tertiary hover:text-bloki-text-primary"
            onClick={toggleSidebar}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft size={12} style={{ transform: 'rotate(180deg)' }} />
          </motion.button>
        )}
      </div>

      {/* Workspace pill */}
      <AnimatePresence>
        {showLabels && (
          <motion.div
            className="mx-4 mt-4 mb-2"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-bloki-bg hover:bg-primary-50 transition-colors cursor-pointer group">
              <div className="w-6 h-6 rounded-md bg-gradient-primary flex items-center justify-center flex-shrink-0">
                <Zap size={12} className="text-white" />
              </div>
              <span className="text-[13px] font-medium text-bloki-text-secondary group-hover:text-primary transition-colors flex-1 truncate">
                {user?.workspace}
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
            </div>
            {/* Role badge */}
            {currentRole !== 'owner' && (
              <div className={cn(
                'mt-1.5 mx-1 px-2.5 py-1 rounded-lg flex items-center gap-1.5',
                currentRole === 'agent'      && 'bg-primary-50',
                currentRole === 'superadmin' && 'bg-zinc-100',
              )}>
                <span className={cn(
                  'w-1.5 h-1.5 rounded-full flex-shrink-0',
                  currentRole === 'agent'      && 'bg-primary',
                  currentRole === 'superadmin' && 'bg-zinc-500',
                )} />
                <span className={cn(
                  'text-[11px] font-semibold',
                  currentRole === 'agent'      && 'text-primary',
                  currentRole === 'superadmin' && 'text-zinc-600',
                )}>
                  {currentRole === 'agent' ? 'Vendedor / PM' : 'Super Admin'}
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto no-scrollbar px-3 py-2 space-y-0.5">
        {visibleNav.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <NavLink key={item.path} to={item.path} onClick={closeIfMobile}>
              <motion.div
                className={cn(
                  'sidebar-item group relative',
                  isActive && 'active',
                  !showLabels && 'justify-center px-0'
                )}
                whileHover={{ x: showLabels ? 2 : 0 }}
                transition={{ duration: 0.15 }}
                title={!showLabels ? item.label : undefined}
              >
                <div className={cn(
                  'flex items-center justify-center flex-shrink-0',
                  !showLabels && 'w-10 h-10 rounded-xl',
                  isActive && !showLabels && 'bg-primary-50',
                )}>
                  <item.icon size={18} className={cn(
                    'flex-shrink-0 transition-colors duration-200',
                    isActive ? 'text-primary' : 'text-bloki-text-tertiary group-hover:text-bloki-text-secondary'
                  )} />
                </div>

                <AnimatePresence>
                  {showLabels && (
                    <motion.span
                      className="text-[14px] leading-none"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.18 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {isActive && showLabels && (
                  <motion.div
                    className="absolute right-2 w-1.5 h-1.5 rounded-full bg-primary"
                    layoutId="activeIndicator"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.div>
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="flex-shrink-0 px-3 pb-3 space-y-0.5" style={{ borderTop: '1px solid rgba(20,20,20,0.06)', paddingTop: '12px' }}>
        {visibleBottom.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <NavLink key={item.path} to={item.path} onClick={closeIfMobile}>
              <motion.div
                className={cn('sidebar-item group relative', isActive && 'active', !showLabels && 'justify-center px-0')}
                whileHover={{ x: showLabels ? 2 : 0 }}
                transition={{ duration: 0.15 }}
                title={!showLabels ? item.label : undefined}
              >
                <div className={cn('flex items-center justify-center flex-shrink-0', !showLabels && 'w-10 h-10 rounded-xl', isActive && !showLabels && 'bg-primary-50')}>
                  <item.icon size={18} className={cn('flex-shrink-0 transition-colors duration-200', isActive ? 'text-primary' : 'text-bloki-text-tertiary group-hover:text-bloki-text-secondary')} />
                </div>
                <AnimatePresence>
                  {showLabels && (
                    <motion.span className="text-[14px] leading-none" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.18 }}>
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {isActive && showLabels && (
                  <motion.div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-primary" layoutId="activeIndicatorBottom" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                )}
              </motion.div>
            </NavLink>
          )
        })}

        {/* User profile button */}
        <div ref={profileRef} className="relative mt-2">
          <button
            onClick={() => setProfileOpen(o => !o)}
            className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-bloki-bg cursor-pointer transition-colors', !showLabels && 'justify-center px-0')}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 text-white text-[12px] font-semibold">
              {getInitials(user?.name || 'U')}
            </div>
            <AnimatePresence>
              {showLabels && (
                <motion.div className="min-w-0 flex-1 text-left" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                  <p className="text-[13px] font-medium text-bloki-text-primary truncate">{user?.name}</p>
                  <p className="text-[11px] text-bloki-text-tertiary truncate">{user?.plan} Plan</p>
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                className="absolute bottom-full mb-2 left-0 right-0 bg-white rounded-2xl shadow-float border border-bloki-border overflow-hidden z-50"
                initial={{ opacity: 0, scale: 0.95, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 8 }}
                transition={{ duration: 0.15 }}
              >
                {/* User info */}
                <div className="px-4 pt-4 pb-3 border-b border-bloki-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[14px] font-bold flex-shrink-0">
                      {getInitials(user?.name || 'U')}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-bloki-text-primary truncate">{user?.name}</p>
                      <p className="text-[11px] text-bloki-text-tertiary truncate">{user?.email}</p>
                      <span className="inline-flex mt-1 px-2 py-0.5 rounded-pill text-[10px] font-bold bg-primary-50 text-primary">{user?.plan} Plan</span>
                    </div>
                  </div>
                </div>
                {/* Actions */}
                <div className="py-1">
                  <button
                    onClick={() => { navigate('/app/settings'); setProfileOpen(false) }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-bloki-text-secondary hover:bg-bloki-bg transition-colors"
                  >
                    <SettingsIcon size={14} className="text-bloki-text-tertiary" /> Profile & Settings
                  </button>
                  <div className="border-t border-bloki-border mx-3 my-1" />
                  <button
                    onClick={() => { logout(); navigate('/login'); setProfileOpen(false) }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={14} /> Sign out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  )
}
