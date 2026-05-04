import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X, Send, Mic, FileText, BarChart3, Zap, Search, Image, Maximize2, Minimize2 } from 'lucide-react'
import { useUIStore } from '@/stores/uiStore'
import { useMediaQuery } from 'usehooks-ts'

const QUICK_ACTIONS = [
  { id: 'report',      icon: BarChart3, label: 'Create report' },
  { id: 'description', icon: FileText,  label: 'Property description' },
  { id: 'score',       icon: Zap,       label: 'Score lead' },
  { id: 'search',      icon: Search,    label: 'Search docs' },
  { id: 'image',       icon: Image,     label: 'Create image' },
]

const INITIAL_MESSAGES = [
  { id: 'm0', from: 'ai', text: 'Hi! I\'m your BLOKI AI Copilot. I can help you generate property descriptions, analyze your pipeline, score leads, and much more. What would you like to do?' }
]

const SUGGESTIONS = [
  'Write a listing for Penthouse 42A',
  'Which leads should I follow up with today?',
  'Create a performance summary for this week',
]

// ─── Floating Bubble ─────────────────────────────────────────────────────────
// Always visible when copilot panel is closed — never disappears
function FloatingBubble() {
  const { aiCopilotOpen, openAICopilot } = useUIStore()

  return (
    <AnimatePresence>
      {!aiCopilotOpen && (
        <motion.div
          className="fixed bottom-6 right-6 z-40"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        >
          {/* Main bubble */}
          <motion.button
            onClick={openAICopilot}
            className="relative w-14 h-14 rounded-full bg-gradient-to-br from-secondary to-primary shadow-float flex items-center justify-center"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
          >
            <Sparkles size={22} className="text-white" />
            {/* Pulse ring */}
            <motion.span
              className="absolute inset-0 rounded-full bg-secondary/30"
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Main Copilot ─────────────────────────────────────────────────────────────
export default function AICopilot() {
  const {
    aiCopilotOpen, closeAICopilot, aiCopilotContext, clearAIContext,
    aiCopilotFocusMode
  } = useUIStore()
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const isMobile = useMediaQuery('(max-width: 639px)')

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (aiCopilotOpen && aiCopilotContext) {
      setInput(aiCopilotContext)
      clearAIContext()
    }
  }, [aiCopilotOpen, aiCopilotContext])

  const sendMessage = async (text) => {
    if (!text.trim()) return
    setMessages(prev => [...prev, { id: `m${Date.now()}`, from: 'user', text }])
    setInput('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    const reply = text.toLowerCase().includes('description')
      ? '**Exceptional Sky Residence in Polanco**\n\nDiscover unparalleled luxury in this extraordinary 320m² penthouse, offering breathtaking panoramic views. 4 en-suite bedrooms, gourmet kitchen, wraparound terrace...'
      : 'Based on your portfolio data:\n\n1. Top priority leads: Roberto Mendoza and Miguel Castro\n2. Penthouse 42A has 12 active inquiries — consider an open house\n3. Studio Reforma lease expires in 3 months — contact tenant proactively'
    setMessages(prev => [...prev, { id: `m${Date.now() + 1}`, from: 'ai', text: reply }])
    setLoading(false)
  }

  // ─── Panel sizing ─────────────────────────────────────────────────────────
  // Focus mode: centered modal, full attention
  // Normal desktop: fixed bottom-right panel
  // Mobile: slides up from bottom

  const isFocus = aiCopilotFocusMode && !isMobile

  const panelClass = isMobile
    ? 'fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-[28px] shadow-float flex flex-col overflow-hidden'
    : isFocus
      ? 'fixed inset-0 m-auto z-50 bg-white rounded-card shadow-float border border-bloki-border flex flex-col overflow-hidden'
      : 'fixed bottom-6 right-6 z-50 w-[420px] bg-white rounded-card shadow-float border border-bloki-border flex flex-col overflow-hidden'

  const panelStyle = isMobile
    ? { height: '88vh' }
    : isFocus
      ? { width: 'min(860px, calc(100vw - 48px))', height: 'min(700px, calc(100vh - 48px))' }
      : { height: '600px' }

  const panelVariants = isMobile
    ? { initial: { y: '100%', opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: '100%', opacity: 0 } }
    : isFocus
      ? { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 } }
      : { initial: { opacity: 0, y: 24, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 24, scale: 0.95 } }

  return (
    <>
      <FloatingBubble />

      <AnimatePresence>
        {aiCopilotOpen && (
          <>
            {/* Backdrop — mobile always, focus mode on desktop */}
            {(isMobile || isFocus) && (
              <motion.div
                className="fixed inset-0 bg-black/30 backdrop-blur-[2px] z-[49]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeAICopilot}
              />
            )}

            <motion.div
              className={panelClass}
              style={panelStyle}
              variants={panelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            >
              {/* Drag handle — mobile */}
              {isMobile && (
                <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
                  <div className="w-10 h-1 rounded-full bg-bloki-border-md" />
                </div>
              )}

              {/* Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-bloki-border bg-gradient-to-r from-secondary-50 to-primary-50 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gradient-secondary flex items-center justify-center flex-shrink-0">
                    <Sparkles size={15} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-bloki-text-primary">BLOKI Copilot</p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="text-[11px] text-bloki-text-secondary">AI Agent ready</span>
                    </div>
                  </div>
                  {isFocus && (
                    <span className="ml-3 px-2 py-0.5 rounded-pill bg-secondary-100 text-secondary text-[10px] font-semibold">Focus Mode</span>
                  )}
                </div>
                <button
                  onClick={closeAICopilot}
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-white/60 transition-colors"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Quick Actions */}
              <div className="px-4 py-3 border-b border-bloki-border flex gap-2 overflow-x-auto no-scrollbar flex-shrink-0">
                {QUICK_ACTIONS.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => sendMessage(a.label)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-bloki-bg border border-bloki-border text-[12px] font-medium text-bloki-text-secondary hover:bg-white hover:border-bloki-border-md transition-all whitespace-nowrap flex-shrink-0"
                  >
                    <a.icon size={12} className="text-secondary" />
                    {a.label}
                  </button>
                ))}
              </div>

              {/* Messages */}
              <div className={`flex-1 overflow-y-auto p-4 lg:p-5 space-y-4 ${isFocus ? 'text-[14px]' : ''}`}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start gap-2.5'}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {msg.from === 'ai' && (
                      <div className="w-7 h-7 rounded-lg bg-gradient-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Sparkles size={12} className="text-white" />
                      </div>
                    )}
                    <div className={`${isFocus ? 'max-w-[75%]' : 'max-w-[85%]'} px-4 py-3 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line ${msg.from === 'user' ? 'bg-primary text-white rounded-br-md' : 'bg-bloki-bg text-bloki-text-primary rounded-bl-md'}`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}

                {loading && (
                  <div className="flex gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-gradient-secondary flex items-center justify-center flex-shrink-0">
                      <Sparkles size={12} className="text-white animate-pulse-soft" />
                    </div>
                    <div className="bg-bloki-bg px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1.5">
                      {[0, 0.15, 0.3].map((d) => (
                        <motion.span key={d} className="w-1.5 h-1.5 rounded-full bg-bloki-text-tertiary" animate={{ y: [-2, 2, -2] }} transition={{ duration: 0.8, repeat: Infinity, delay: d }} />
                      ))}
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions */}
              {messages.length <= 1 && (
                <div className={`px-4 pb-3 flex ${isFocus ? 'flex-row gap-3' : 'flex-col gap-2'} flex-shrink-0`}>
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => sendMessage(s)} className="text-left px-4 py-2.5 rounded-xl bg-bloki-bg border border-bloki-border text-[12px] text-bloki-text-secondary hover:bg-white hover:border-primary-200 hover:text-primary transition-all">
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="px-4 pb-4 flex-shrink-0" style={{ paddingBottom: isMobile ? 'max(16px, env(safe-area-inset-bottom))' : undefined }}>
                <div className="flex items-center gap-2 bg-bloki-bg rounded-2xl px-4 py-3 border border-bloki-border focus-within:border-primary-200 focus-within:bg-white transition-all">
                  <input
                    className="flex-1 bg-transparent outline-none text-[14px] text-bloki-text-primary placeholder:text-bloki-text-tertiary"
                    placeholder={isFocus ? 'Write your prompt in detail...' : 'Ask anything...'}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                    autoFocus={isFocus}
                  />
                  <button className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:text-bloki-text-secondary transition-colors">
                    <Mic size={14} />
                  </button>
                  <motion.button
                    className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center flex-shrink-0"
                    onClick={() => sendMessage(input)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send size={13} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
