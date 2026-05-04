import { Outlet, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogOut, Bell, HelpCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function TenantLayout() {
  const navigate = useNavigate()

  const handleLogout = () => {
    toast.success('Sesión cerrada')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-bloki-bg flex flex-col">
      {/* Top bar */}
      <header className="bg-white border-b border-bloki-border sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-black text-[11px]">B</span>
            </div>
            <span className="font-bold text-[15px] text-bloki-text-primary tracking-tight">BLOKI</span>
            <span className="hidden sm:block text-[11px] text-bloki-text-tertiary font-medium ml-1 border-l border-bloki-border pl-3">Portal del inquilino</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => toast('Centro de ayuda próximamente')}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg hover:text-bloki-text-primary transition-all"
            >
              <HelpCircle size={16} />
            </button>
            <button
              onClick={() => toast('Sin notificaciones nuevas')}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg hover:text-bloki-text-primary transition-all relative"
            >
              <Bell size={16} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 ml-1 px-3 py-1.5 rounded-xl border border-bloki-border text-[12px] font-medium text-bloki-text-secondary hover:bg-bloki-bg hover:text-bloki-text-primary transition-all"
            >
              <LogOut size={13} />
              <span className="hidden sm:block">Salir</span>
            </button>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-bloki-border py-4 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <p className="text-[11px] text-bloki-text-tertiary">© 2026 BLOKI — Portal del inquilino</p>
          <p className="text-[11px] text-bloki-text-tertiary">Soporte: soporte@bloki.mx</p>
        </div>
      </footer>
    </div>
  )
}
