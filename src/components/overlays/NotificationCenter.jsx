import { motion, AnimatePresence } from 'framer-motion'
import { Bell, X, FileText, Users, Calendar, DollarSign, Sparkles, ExternalLink } from 'lucide-react'
import { useUIStore } from '@/stores/uiStore'
import { useAppStore } from '@/stores/appStore'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const TYPE_ICONS = { lead: Users, contract: FileText, visit: Calendar, rent: DollarSign, ai: Sparkles }
const TYPE_COLORS = { lead: 'bg-blue-50 text-blue-600', contract: 'bg-emerald-50 text-emerald-600', visit: 'bg-primary-50 text-primary', rent: 'bg-secondary-50 text-secondary', ai: 'bg-violet-50 text-violet-600' }

export default function NotificationCenter() {
  const { notificationCenterOpen, closeNotifications } = useUIStore()
  const { notifications, markNotificationRead, markAllRead } = useAppStore()
  const navigate = useNavigate()

  const handleViewAll = () => {
    markAllRead()
    closeNotifications()
    navigate('/admin/audit')
    toast.success('Showing full activity log')
  }

  return (
    <AnimatePresence>
      {notificationCenterOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={closeNotifications} />
          <motion.div
            className="fixed top-16 right-4 z-50 w-[380px] bg-white rounded-card shadow-float border border-bloki-border overflow-hidden"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-bloki-border">
              <div className="flex items-center gap-2">
                <Bell size={16} className="text-bloki-text-primary" />
                <span className="text-[15px] font-semibold text-bloki-text-primary">Notifications</span>
                <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                  {notifications.filter(n => !n.read).length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={markAllRead} className="text-[12px] font-medium text-primary hover:text-primary-600 transition-colors">Mark all read</button>
                <button onClick={closeNotifications} className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
                  <X size={14} />
                </button>
              </div>
            </div>

            <div className="max-h-96 overflow-y-auto">
              {notifications.map((n, i) => {
                const Icon = TYPE_ICONS[n.type] || Bell
                const colors = TYPE_COLORS[n.type] || 'bg-bloki-bg text-bloki-text-secondary'
                return (
                  <motion.div
                    key={n.id}
                    className={`flex items-start gap-3 px-5 py-4 border-b border-bloki-border cursor-pointer transition-colors hover:bg-bloki-bg ${n.read ? 'opacity-60' : ''}`}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: n.read ? 0.6 : 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => markNotificationRead(n.id)}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${colors}`}>
                      <Icon size={15} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-bloki-text-primary">{n.title}</p>
                      <p className="text-[12px] text-bloki-text-secondary mt-0.5">{n.message}</p>
                      <p className="text-[11px] text-bloki-text-tertiary mt-1">{n.time}</p>
                    </div>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" />}
                  </motion.div>
                )
              })}
            </div>

            <div className="px-5 py-3 border-t border-bloki-border">
              <button
                onClick={handleViewAll}
                className="flex items-center justify-center gap-1.5 text-[13px] font-medium text-primary hover:text-primary-600 transition-colors w-full"
              >
                <ExternalLink size={12} />
                View all activity
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
