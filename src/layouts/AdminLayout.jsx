import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Building, Key, Shield, ClipboardList,
  ChevronLeft, Link, Menu, X, Palette
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useMediaQuery } from 'usehooks-ts'

const NAV = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { path: '/admin/tenants', icon: Building, label: 'Tenants' },
  { path: '/admin/platform', icon: Palette, label: 'Platform & Plans' },
  { path: '/admin/api-credentials', icon: Key, label: 'API Credentials' },
  { path: '/admin/roles', icon: Shield, label: 'Roles & Permissions' },
  { path: '/admin/audit', icon: ClipboardList, label: 'Audit Logs' },
]

export default function AdminLayout() {
  const [expanded, setExpanded] = useState(true)
  const location = useLocation()
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  useEffect(() => {
    if (!isDesktop) setExpanded(false)
  }, [isDesktop])

  const sidebarWidth = isDesktop ? (expanded ? 260 : 72) : 260
  const sidebarX = !isDesktop && !expanded ? -260 : 0
  const contentMargin = isDesktop ? (expanded ? 260 : 72) : 0

  const closeOnMobile = () => { if (!isDesktop) setExpanded(false) }

  return (
    <div className="flex h-screen bg-bloki-bg overflow-hidden">
      {/* Mobile backdrop */}
      <AnimatePresence>
        {expanded && !isDesktop && (
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-[2px] z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpanded(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className="fixed left-0 top-0 h-full z-40 flex flex-col bg-[#0F0F0E] text-white"
        animate={{ width: sidebarWidth, x: sidebarX }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{ width: sidebarWidth }}
      >
        <div className="h-14 lg:h-16 flex items-center justify-between px-4 flex-shrink-0 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                <rect x="2" y="2" width="5.5" height="7.5" rx="1.5" fill="white"/>
                <rect x="10.5" y="2" width="5.5" height="5.5" rx="1.5" fill="white" opacity="0.7"/>
                <rect x="2" y="12" width="14" height="4" rx="1.5" fill="white" opacity="0.5"/>
              </svg>
            </div>
            <AnimatePresence>
              {(expanded || !isDesktop) && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="text-[15px] font-bold font-heading">BLOKI</p>
                  <p className="text-[10px] text-white/40 -mt-0.5 uppercase tracking-widest">Super Admin</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all"
            onClick={() => setExpanded(!expanded)}
          >
            {!isDesktop
              ? <X size={15} />
              : <motion.div animate={{ rotate: expanded ? 0 : 180 }}><ChevronLeft size={15} /></motion.div>
            }
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <NavLink key={item.path} to={item.path} onClick={closeOnMobile}>
                <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${isActive ? 'bg-white/10 text-white' : 'text-white/50 hover:bg-white/5 hover:text-white/80'} ${isDesktop && !expanded ? 'justify-center' : ''}`}>
                  <item.icon size={17} className="flex-shrink-0" />
                  <AnimatePresence>
                    {(expanded || !isDesktop) && (
                      <motion.span className="text-[14px] font-medium" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </NavLink>
            )
          })}
        </nav>

        <div className="px-3 pb-4 border-t border-white/10 pt-4">
          <NavLink to="/app/dashboard" onClick={closeOnMobile}>
            <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/40 hover:bg-white/5 hover:text-white/70 transition-all cursor-pointer ${isDesktop && !expanded ? 'justify-center' : ''}`}>
              <Link size={16} className="flex-shrink-0" />
              <AnimatePresence>
                {(expanded || !isDesktop) && <motion.span className="text-[13px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>Client App</motion.span>}
              </AnimatePresence>
            </div>
          </NavLink>
        </div>
      </motion.aside>

      <motion.div
        className="flex-1 flex flex-col overflow-hidden"
        animate={{ marginLeft: contentMargin }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <header className="h-14 lg:h-16 bg-white flex items-center px-4 lg:px-8 flex-shrink-0 border-b border-bloki-border gap-3">
          {/* Hamburger — mobile */}
          <button
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl text-bloki-text-tertiary hover:bg-bloki-bg transition-colors"
            onClick={() => setExpanded(true)}
          >
            <Menu size={18} />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-[12px] text-bloki-text-tertiary hidden sm:inline">Super Admin</span>
            <span className="text-bloki-text-tertiary hidden sm:inline">/</span>
            <span className="text-[12px] font-medium text-bloki-text-primary capitalize">
              {location.pathname.split('/').pop().replace(/-/g, ' ') || 'Dashboard'}
            </span>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-8">
          <Outlet />
        </main>
      </motion.div>
    </div>
  )
}
