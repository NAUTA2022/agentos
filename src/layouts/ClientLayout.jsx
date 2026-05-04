import { Outlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import Sidebar from '@/components/navigation/Sidebar'
import Topbar from '@/components/navigation/Topbar'
import { useUIStore } from '@/stores/uiStore'
import { useMediaQuery } from 'usehooks-ts'

export default function ClientLayout() {
  const { sidebarExpanded, setSidebarExpanded } = useUIStore()
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  // Auto-close sidebar on mobile on initial mount
  useEffect(() => {
    if (!isDesktop) setSidebarExpanded(false)
  }, [isDesktop])

  // On mobile the sidebar floats as a drawer — content never shifts
  const contentMargin = isDesktop ? (sidebarExpanded ? 280 : 84) : 0

  return (
    <div className="flex h-screen bg-bloki-bg overflow-hidden">
      {/* Mobile overlay backdrop */}
      <AnimatePresence>
        {sidebarExpanded && !isDesktop && (
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-[2px] z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSidebarExpanded(false)}
          />
        )}
      </AnimatePresence>

      <Sidebar />

      {/* Content — shifts on desktop, full-width on mobile */}
      <motion.div
        className="flex flex-col flex-1 min-w-0 overflow-hidden"
        animate={{ marginLeft: contentMargin }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <Topbar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-8">
            <Outlet />
          </div>
        </main>
      </motion.div>
    </div>
  )
}
