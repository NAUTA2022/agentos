import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, Sparkles, ChevronDown, Menu, User, Settings, LogOut, Shield } from 'lucide-react'
import { useUIStore } from '@/stores/uiStore'
import { useAuthStore } from '@/stores/authStore'
import { useAppStore } from '@/stores/appStore'
import { useMediaQuery } from 'usehooks-ts'
import { useNavigate } from 'react-router-dom'
import { getInitials } from '@/lib/utils'

export default function Topbar() {
  const { openCommandPalette, toggleNotifications, toggleAICopilot, toggleSidebar, setSidebarExpanded, sidebarExpanded } = useUIStore()
  const { user, logout } = useAuthStore()
  const { notifications } = useAppStore()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const navigate = useNavigate()
  const unread = notifications.filter((n) => !n.read).length
  const [showUserMenu, setShowUserMenu] = useState(false)
  const userMenuRef = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = () => {
    setShowUserMenu(false)
    logout()
    navigate('/login')
  }

  return (
    <motion.header
      className="h-14 lg:h-16 bg-white/90 backdrop-blur-sm flex items-center justify-between px-4 lg:px-8 flex-shrink-0 sticky top-0 z-30 gap-3"
      style={{ borderBottom: '1px solid rgba(20,20,20,0.06)' }}
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Left: Hamburger (mobile) + Search (desktop) */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Hamburger — mobile only */}
        <motion.button
          className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-bloki-text-secondary hover:bg-bloki-bg transition-colors flex-shrink-0"
          onClick={() => setSidebarExpanded(true)}
          whileTap={{ scale: 0.92 }}
        >
          <Menu size={20} />
        </motion.button>

        {/* Logo text — mobile only (sidebar hidden) */}
        <span className="lg:hidden text-[16px] font-heading font-extrabold text-bloki-text-primary tracking-tight">
          BLOKI
        </span>

        {/* Search — desktop */}
        <motion.button
          className="hidden lg:flex items-center gap-3 px-4 py-2.5 rounded-xl bg-bloki-bg hover:bg-white hover:shadow-soft border border-transparent hover:border-bloki-border transition-all duration-250 group min-w-[260px] max-w-[360px]"
          onClick={openCommandPalette}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <Search size={15} className="text-bloki-text-tertiary group-hover:text-bloki-text-secondary transition-colors flex-shrink-0" />
          <span className="text-[14px] text-bloki-text-tertiary flex-1 text-left">Search everything...</span>
          <div className="flex items-center gap-1">
            <kbd className="flex items-center justify-center w-5 h-5 rounded-md bg-bloki-border text-bloki-text-tertiary text-[10px] font-medium">⌘</kbd>
            <kbd className="flex items-center justify-center w-5 h-5 rounded-md bg-bloki-border text-bloki-text-tertiary text-[10px] font-medium">K</kbd>
          </div>
        </motion.button>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1.5 lg:gap-2 flex-shrink-0">
        {/* Search icon — mobile only */}
        <motion.button
          className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-bloki-text-secondary hover:bg-bloki-bg transition-colors"
          onClick={openCommandPalette}
          whileTap={{ scale: 0.92 }}
        >
          <Search size={18} />
        </motion.button>

        {/* AI Credits */}
        <motion.div
          className="hidden sm:flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3.5 py-2 rounded-xl bg-secondary-50 border border-secondary-100 cursor-pointer hover:bg-secondary-100 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={toggleAICopilot}
        >
          <Sparkles size={13} className="text-secondary flex-shrink-0" />
          <span className="text-[12px] lg:text-[13px] font-semibold text-secondary">{user?.aiCredits?.toLocaleString()}</span>
          <span className="hidden lg:inline text-[12px] text-secondary/60">credits</span>
        </motion.div>

        {/* Sparkles mobile (no credits text) */}
        <motion.button
          className="sm:hidden w-9 h-9 rounded-xl flex items-center justify-center bg-secondary-50 text-secondary"
          onClick={toggleAICopilot}
          whileTap={{ scale: 0.92 }}
        >
          <Sparkles size={16} />
        </motion.button>

        {/* Notifications */}
        <motion.button
          className="relative w-9 h-9 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg hover:text-bloki-text-primary transition-all"
          onClick={toggleNotifications}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell size={17} />
          {unread > 0 && (
            <motion.span
              className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              {unread}
            </motion.span>
          )}
        </motion.button>

        {/* Divider — desktop */}
        <div className="hidden lg:block w-px h-6 bg-bloki-border mx-1" />

        {/* User */}
        <div className="relative" ref={userMenuRef}>
          <motion.div
            className="flex items-center gap-2 lg:gap-2.5 px-2 lg:px-3 py-2 rounded-xl hover:bg-bloki-bg cursor-pointer transition-all group"
            whileHover={{ scale: 1.01 }}
            onClick={() => setShowUserMenu(v => !v)}
          >
            <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[11px] lg:text-[12px] font-semibold flex-shrink-0">
              {getInitials(user?.name || 'U')}
            </div>
            <div className="hidden md:block">
              <p className="text-[13px] font-medium text-bloki-text-primary leading-tight">{user?.name?.split(' ')[0]}</p>
              <p className="text-[11px] text-bloki-text-tertiary leading-tight capitalize">{user?.role}</p>
            </div>
            <motion.div
              animate={{ rotate: showUserMenu ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={13} className="hidden md:block text-bloki-text-tertiary group-hover:text-bloki-text-secondary transition-colors" />
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {showUserMenu && (
              <motion.div
                className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-float border border-bloki-border overflow-hidden z-50"
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              >
                {/* User info header */}
                <div className="px-4 py-4 border-b border-bloki-border bg-bloki-bg/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[13px] font-semibold flex-shrink-0">
                      {getInitials(user?.name || 'U')}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-bloki-text-primary truncate">{user?.name}</p>
                      <p className="text-[12px] text-bloki-text-tertiary truncate">{user?.email}</p>
                      <span className="inline-block mt-0.5 px-2 py-0.5 rounded-pill text-[10px] font-semibold bg-primary-50 text-primary capitalize">{user?.role}</span>
                    </div>
                  </div>
                </div>

                {/* Menu items */}
                <div className="p-1.5">
                  <button
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-bloki-bg transition-colors text-left"
                    onClick={() => { setShowUserMenu(false); navigate('/brand/settings') }}
                  >
                    <div className="w-7 h-7 rounded-lg bg-bloki-bg flex items-center justify-center">
                      <User size={13} className="text-bloki-text-secondary" />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-bloki-text-primary">Profile & Settings</p>
                      <p className="text-[11px] text-bloki-text-tertiary">Manage your account</p>
                    </div>
                  </button>

                  <button
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-bloki-bg transition-colors text-left"
                    onClick={() => { setShowUserMenu(false); navigate('/admin/dashboard') }}
                  >
                    <div className="w-7 h-7 rounded-lg bg-bloki-bg flex items-center justify-center">
                      <Shield size={13} className="text-bloki-text-secondary" />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-bloki-text-primary">Admin Panel</p>
                      <p className="text-[11px] text-bloki-text-tertiary">Super admin controls</p>
                    </div>
                  </button>
                </div>

                <div className="p-1.5 border-t border-bloki-border">
                  <button
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-50 transition-colors text-left group"
                    onClick={handleLogout}
                  >
                    <div className="w-7 h-7 rounded-lg bg-bloki-bg group-hover:bg-red-100 flex items-center justify-center transition-colors">
                      <LogOut size={13} className="text-bloki-text-secondary group-hover:text-red-500 transition-colors" />
                    </div>
                    <p className="text-[13px] font-medium text-bloki-text-secondary group-hover:text-red-500 transition-colors">Sign out</p>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  )
}
