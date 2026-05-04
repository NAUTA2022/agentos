import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Building2, Users, FileText, BarChart3, Sparkles, ArrowRight, Command } from 'lucide-react'
import { useUIStore } from '@/stores/uiStore'
import { useNavigate } from 'react-router-dom'

const COMMANDS = [
  { id: 'go-dashboard', label: 'Go to Dashboard', icon: BarChart3, path: '/app/dashboard', group: 'Navigate' },
  { id: 'go-crm', label: 'Open CRM', icon: Users, path: '/app/crm', group: 'Navigate' },
  { id: 'go-properties', label: 'Properties', icon: Building2, path: '/app/properties', group: 'Navigate' },
  { id: 'go-contracts', label: 'Contracts', icon: FileText, path: '/app/contracts', group: 'Navigate' },
  { id: 'go-ai', label: 'AI Tools', icon: Sparkles, path: '/app/ai', group: 'Navigate' },
  { id: 'new-property', label: 'New Property', icon: Building2, path: '/app/properties', group: 'Create' },
  { id: 'new-contract', label: 'New Contract', icon: FileText, path: '/app/contracts', group: 'Create' },
  { id: 'ai-description', label: 'Generate Property Description', icon: Sparkles, path: '/app/ai', group: 'AI' },
  { id: 'ai-report', label: 'Create Performance Report', icon: Sparkles, path: '/app/ai', group: 'AI' },
]

export default function CommandPalette() {
  const { commandPaletteOpen, closeCommandPalette } = useUIStore()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        commandPaletteOpen ? closeCommandPalette() : useUIStore.getState().openCommandPalette()
      }
      if (e.key === 'Escape') closeCommandPalette()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [commandPaletteOpen])

  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setQuery('')
      setSelected(0)
    }
  }, [commandPaletteOpen])

  const filtered = COMMANDS.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.group.toLowerCase().includes(query.toLowerCase())
  )

  const groups = [...new Set(filtered.map(c => c.group))]

  const handleSelect = (cmd) => {
    navigate(cmd.path)
    closeCommandPalette()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, filtered.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)) }
    if (e.key === 'Enter' && filtered[selected]) handleSelect(filtered[selected])
  }

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={closeCommandPalette} />
          <motion.div
            className="relative w-full max-w-lg bg-white rounded-card shadow-float overflow-hidden"
            initial={{ scale: 0.96, y: -16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: -16 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-bloki-border">
              <Search size={18} className="text-bloki-text-tertiary flex-shrink-0" />
              <input
                ref={inputRef}
                className="flex-1 text-[15px] outline-none text-bloki-text-primary placeholder:text-bloki-text-tertiary bg-transparent"
                placeholder="Search or type a command..."
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelected(0) }}
                onKeyDown={handleKeyDown}
              />
              <kbd className="px-2 py-1 rounded-md bg-bloki-bg text-bloki-text-tertiary text-[11px] font-medium">ESC</kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto py-2">
              {groups.map((group) => (
                <div key={group}>
                  <p className="px-5 py-2 text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-widest">{group}</p>
                  {filtered.filter(c => c.group === group).map((cmd, gi) => {
                    const idx = filtered.indexOf(cmd)
                    return (
                      <button
                        key={cmd.id}
                        className={`w-full flex items-center gap-3 px-5 py-3 transition-colors ${idx === selected ? 'bg-primary-50' : 'hover:bg-bloki-bg'}`}
                        onClick={() => handleSelect(cmd)}
                        onMouseEnter={() => setSelected(idx)}
                      >
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${idx === selected ? 'bg-primary text-white' : 'bg-bloki-bg text-bloki-text-secondary'}`}>
                          <cmd.icon size={15} />
                        </div>
                        <span className="text-[14px] font-medium text-bloki-text-primary flex-1 text-left">{cmd.label}</span>
                        {idx === selected && <ArrowRight size={14} className="text-primary" />}
                      </button>
                    )
                  })}
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="px-5 py-8 text-center text-[14px] text-bloki-text-tertiary">No results for "{query}"</div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-bloki-border flex items-center gap-4 text-[11px] text-bloki-text-tertiary">
              <span>↑↓ Navigate</span>
              <span>↵ Open</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
