import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Phone, Video, Search, ArrowLeft, Sparkles, Plus, MoreHorizontal, Settings, Users, Paperclip, Smile, FileText, Image, Film, File, ChevronRight, X, BookOpen, Zap, MessageSquare as MsgIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { useUIStore } from '@/stores/uiStore'

/* ─── Data ─────────────────────────────────────────── */
const THREADS = [
  { id: 'th1', name: 'Roberto Mendoza', last: 'Sounds great! When can we visit?', time: '11:15', unread: 2, status: 'online', role: 'Buyer' },
  { id: 'th2', name: 'Isabella Vargas', last: 'I\'ll check availability tomorrow', time: '11:15', unread: 0, status: 'online', role: 'Tenant' },
  { id: 'th3', name: 'Miguel Ángel Castro', last: 'Please send the proposal PDF', time: '10:05', unread: 1, status: 'away', role: 'Investor' },
  { id: 'th4', name: 'Carmen Elizondo', last: 'The contract looks good 👍', time: '15:09', unread: 0, status: 'offline', role: 'Buyer' },
  { id: 'th5', name: 'Sofía Martínez', last: 'I suggest to start the visit next week', time: '14:09', unread: 0, status: 'offline', role: 'Agent' },
]

const INITIAL_MESSAGES_BY_THREAD = {
  th1: [
    { id: 'm1', from: 'client', text: 'Hello! I\'m interested in the Penthouse 42A listing.', time: '10:30' },
    { id: 'm2', from: 'me', text: 'Hi Roberto! Great choice. The property is 320m² with stunning views. Would you like to schedule a visit?', time: '10:32' },
    { id: 'm3', from: 'client', text: 'Yes, definitely. What times are available this week?', time: '10:45' },
    { id: 'm4', from: 'me', text: 'I have availability Thursday at 3pm or Friday morning. Which works better for you?', time: '10:47' },
    { id: 'm5', from: 'client', text: 'Sounds great! When can we visit?', time: '10:50' },
  ],
  th2: [
    { id: 'm1', from: 'client', text: 'Hi, I saw the Studio Reforma listing online.', time: '09:10' },
    { id: 'm2', from: 'me', text: 'Hello Isabella! Yes, it\'s a beautiful 65m² studio on Paseo de la Reforma. Are you looking to rent?', time: '09:15' },
    { id: 'm3', from: 'client', text: 'I\'ll check availability tomorrow', time: '09:30' },
  ],
  th3: [
    { id: 'm1', from: 'client', text: 'I\'m interested in investing in Torre Ángel PH-3.', time: '14:00' },
    { id: 'm2', from: 'me', text: 'Miguel, excellent choice. It\'s a prime penthouse at 520m² with incredible ROI potential.', time: '14:05' },
    { id: 'm3', from: 'client', text: 'Please send the proposal PDF', time: '14:20' },
  ],
  th4: [
    { id: 'm1', from: 'me', text: 'Carmen, I\'ve sent over the draft contract for Depto Santa Fe 8B. Please review it at your convenience.', time: '11:00' },
    { id: 'm2', from: 'client', text: 'The contract looks good 👍', time: '11:45' },
  ],
  th5: [
    { id: 'm1', from: 'client', text: 'Hey! Can we sync on the Lomas portfolio this week?', time: '13:00' },
    { id: 'm2', from: 'me', text: 'Sure, I\'m free Thursday afternoon. Does 3pm work?', time: '13:12' },
    { id: 'm3', from: 'client', text: 'I suggest to start the visit next week', time: '14:09' },
  ],
}

const AI_REPLIES = {
  th1: 'Thursday at 3pm works perfectly! I\'ll send you the address and a reminder. See you then! 🏠',
  th2: 'Perfect, I\'ll hold the listing open for your review. Feel free to reach out with any questions!',
  th3: 'I\'ll have the full investment proposal with ROI projections ready within 24 hours.',
  th4: 'Wonderful! I\'ll proceed to finalize the documentation. We can schedule the signing at your convenience.',
  th5: 'Sounds good! I\'ll prepare the portfolio summary for our meeting.',
}

const SHARED_FILES_BY_THREAD = {
  th1: { total: 12, links: 4, byType: [{ label: 'Documents', count: 6, size: '42 MB', color: '#7C6CFF', Icon: FileText }, { label: 'Photos', count: 4, size: '218 MB', color: '#10B981', Icon: Image }, { label: 'Videos', count: 2, size: '180 MB', color: '#F59E0B', Icon: Film }] },
  th2: { total: 7, links: 2, byType: [{ label: 'Documents', count: 5, size: '18 MB', color: '#7C6CFF', Icon: FileText }, { label: 'Photos', count: 2, size: '44 MB', color: '#10B981', Icon: Image }] },
  th3: { total: 21, links: 8, byType: [{ label: 'Documents', count: 14, size: '193 MB', color: '#7C6CFF', Icon: FileText }, { label: 'Photos', count: 5, size: '321 MB', color: '#10B981', Icon: Image }, { label: 'Videos', count: 2, size: '210 MB', color: '#F59E0B', Icon: Film }] },
  th4: { total: 3, links: 1, byType: [{ label: 'Documents', count: 3, size: '8 MB', color: '#7C6CFF', Icon: FileText }] },
  th5: { total: 8, links: 3, byType: [{ label: 'Documents', count: 5, size: '22 MB', color: '#7C6CFF', Icon: FileText }, { label: 'Other', count: 3, size: '15 MB', color: '#EF4444', Icon: File }] },
}

const STATUS_COLORS = { online: 'bg-emerald-400', away: 'bg-amber-400', offline: 'bg-bloki-border' }

/* ─── Avatar ────────────────────────────────────────── */
function Avatar({ name, size = 'md', status }) {
  const colors = ['bg-gradient-primary', 'bg-emerald-500', 'bg-violet-500', 'bg-amber-500', 'bg-pink-500']
  const idx = name.charCodeAt(0) % colors.length
  const sz = size === 'lg' ? 'w-14 h-14 text-xl' : size === 'sm' ? 'w-8 h-8 text-[12px]' : 'w-10 h-10 text-[13px]'
  return (
    <div className="relative flex-shrink-0">
      <div className={`${sz} ${colors[idx]} rounded-full flex items-center justify-center text-white font-semibold`}>
        {name.charAt(0)}
      </div>
      {status && (
        <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${STATUS_COLORS[status] || 'bg-bloki-border'}`} />
      )}
    </div>
  )
}

/* ─── AI Context Modal ───────────────────────────────── */
const AI_CONTEXT_OPTIONS = [
  {
    id: 'none',
    icon: Zap,
    title: 'Iniciar sin contexto',
    desc: 'El agente responde de forma general con su conocimiento base.',
    color: 'text-primary bg-primary-50 border-primary-200',
  },
  {
    id: 'study',
    icon: BookOpen,
    title: 'Estudiar el chat',
    desc: 'El agente analiza la conversación y decide la mejor respuesta.',
    color: 'text-secondary bg-secondary-50 border-secondary-200',
  },
  {
    id: 'custom',
    icon: MsgIcon,
    title: 'Dar instrucciones',
    desc: 'Tú defines cómo quieres que lleve la conversación.',
    color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  },
]

function AIContextModal({ open, onClose, threadName, onActivate }) {
  const [selected, setSelected] = useState('none')
  const [customInstructions, setCustomInstructions] = useState('')

  const handleActivate = () => {
    if (selected === 'custom' && !customInstructions.trim()) {
      toast.error('Escribe las instrucciones para el agente')
      return
    }
    onActivate({ mode: selected, instructions: customInstructions })
    toast.success('IA activada para esta conversación')
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Activar respuesta con IA"
      subtitle={`¿Cómo quieres que el agente maneje la conversación con ${threadName}?`}
      footer={
        <div className="flex justify-between">
          <Button variant="ghost" size="sm" onClick={onClose}>Cancelar</Button>
          <Button variant="primary" size="sm" icon={Sparkles} onClick={handleActivate}>Activar IA</Button>
        </div>
      }
    >
      <div className="space-y-3">
        {AI_CONTEXT_OPTIONS.map(opt => {
          const Icon = opt.icon
          const active = selected === opt.id
          return (
            <button
              key={opt.id}
              onClick={() => setSelected(opt.id)}
              className={`w-full flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${active ? opt.color : 'border-bloki-border hover:border-bloki-border-md'}`}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${active ? 'bg-white/60' : 'bg-bloki-bg'}`}>
                <Icon size={16} className={active ? '' : 'text-bloki-text-secondary'} />
              </div>
              <div>
                <p className={`text-[13px] font-semibold ${active ? '' : 'text-bloki-text-primary'}`}>{opt.title}</p>
                <p className={`text-[12px] mt-0.5 ${active ? 'opacity-80' : 'text-bloki-text-secondary'}`}>{opt.desc}</p>
              </div>
            </button>
          )
        })}

        <AnimatePresence>
          {selected === 'custom' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <textarea
                autoFocus
                className="bloki-input w-full min-h-[100px] resize-none leading-relaxed mt-1"
                placeholder="Ej: Propón una visita para el próximo jueves. Menciona las características del Penthouse 42A. Usa un tono amigable pero profesional..."
                value={customInstructions}
                onChange={e => setCustomInstructions(e.target.value)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  )
}

/* ─── Main Page ─────────────────────────────────────── */
export default function ConversationsPage() {
  const [active, setActive] = useState(THREADS[0])
  const [threads, setThreads] = useState(THREADS)
  const [messagesByThread, setMessagesByThread] = useState(INITIAL_MESSAGES_BY_THREAD)
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('messages')
  // AI per-thread state
  const [aiByThread, setAiByThread] = useState({}) // { [threadId]: { enabled, mode, instructions } }
  const [showAIModal, setShowAIModal] = useState(false)
  const messagesEndRef = useRef(null)
  const { openAICopilotWith } = useUIStore()

  const currentAI = active ? (aiByThread[active.id] || { enabled: false }) : { enabled: false }

  const toggleAI = () => {
    if (currentAI.enabled) {
      setAiByThread(s => ({ ...s, [active.id]: { ...s[active.id], enabled: false } }))
      toast('IA desactivada para este chat', { icon: '🤖' })
    } else {
      setShowAIModal(true)
    }
  }

  const handleAIActivate = ({ mode, instructions }) => {
    setAiByThread(s => ({ ...s, [active.id]: { enabled: true, mode, instructions } }))
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messagesByThread, active])

  const openThread = (t) => {
    setActive(t)
    setActiveTab('messages')
    setThreads(prev => prev.map(th => th.id === t.id ? { ...th, unread: 0 } : th))
  }

  const sendMessage = async () => {
    if (!input.trim() || !active) return
    const text = input.trim()
    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
    const newMsg = { id: `m${Date.now()}`, from: 'me', text, time: now }
    setMessagesByThread(prev => ({ ...prev, [active.id]: [...(prev[active.id] || []), newMsg] }))
    setThreads(prev => prev.map(th => th.id === active.id ? { ...th, last: text, time: 'now' } : th))
    setInput('')
    setSending(true)
    await new Promise(r => setTimeout(r, 1400))
    const replyText = AI_REPLIES[active.id] || 'Thank you! I\'ll get back to you shortly.'
    const reply = { id: `m${Date.now() + 1}`, from: 'client', text: replyText, time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) }
    setMessagesByThread(prev => ({ ...prev, [active.id]: [...(prev[active.id] || []), reply] }))
    setThreads(prev => prev.map(th => th.id === active.id ? { ...th, last: replyText, time: 'now' } : th))
    setSending(false)
  }

  const filteredThreads = threads.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()))
  const currentMessages = active ? (messagesByThread[active.id] || []) : []
  const sharedFiles = active ? (SHARED_FILES_BY_THREAD[active.id] || { total: 0, links: 0, byType: [] }) : { total: 0, links: 0, byType: [] }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="flex h-[calc(100vh-80px)] min-h-0 -mx-4 lg:-mx-8 -my-6 bg-bloki-bg/30">

      {/* ── Col 1: Sidebar ── */}
      <div className="w-72 flex-shrink-0 bg-white border-r border-bloki-border flex flex-col">
        {/* My profile header */}
        <div className="p-5 border-b border-bloki-border flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Avatar name="Alejandro" size="md" status="online" />
              <div>
                <p className="text-[14px] font-bold text-bloki-text-primary">Jontray Arnold</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[11px] text-emerald-600 font-medium">available</span>
                  <ChevronRight size={10} className="text-bloki-text-tertiary" />
                </div>
              </div>
            </div>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
              <Settings size={14} />
            </button>
          </div>
          {/* Search */}
          <div className="relative">
            <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
            <input
              className="bloki-input w-full pl-9 text-[13px] py-2.5"
              placeholder="Search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Thread list */}
        <div className="flex items-center justify-between px-5 py-3 flex-shrink-0">
          <span className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">Last chats</span>
          <div className="flex items-center gap-1">
            <button className="w-6 h-6 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors"
              onClick={() => toast('New conversation')}>
              <Plus size={13} />
            </button>
            <button className="w-6 h-6 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
              <MoreHorizontal size={13} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredThreads.map((t) => (
            <motion.button
              key={t.id}
              onClick={() => openThread(t)}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-bloki-bg transition-colors text-left relative ${active?.id === t.id ? 'bg-primary-50' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {active?.id === t.id && (
                <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-primary rounded-full" />
              )}
              <Avatar name={t.name} size="sm" status={t.status} />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <p className={`text-[13px] truncate ${t.unread > 0 ? 'font-bold text-bloki-text-primary' : 'font-semibold text-bloki-text-primary'}`}>{t.name}</p>
                  <span className="text-[10px] text-bloki-text-tertiary flex-shrink-0 ml-2">{t.time}</span>
                </div>
                <p className={`text-[11px] truncate mt-0.5 ${t.unread > 0 ? 'text-bloki-text-secondary font-medium' : 'text-bloki-text-tertiary'}`}>{t.last}</p>
              </div>
              {t.unread > 0 && (
                <span className="w-5 h-5 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center flex-shrink-0">{t.unread}</span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Col 2: Chat area ── */}
      {active ? (
        <div className="flex-1 flex flex-col min-w-0 bg-white border-r border-bloki-border">
          {/* Chat header */}
          <div className="h-16 px-5 flex items-center justify-between border-b border-bloki-border flex-shrink-0 bg-white">
            <div className="flex items-center gap-3">
              <Avatar name={active.name} size="sm" status={active.status} />
              <div>
                <p className="text-[14px] font-bold text-bloki-text-primary">{active.name}</p>
                <p className={`text-[11px] font-medium ${active.status === 'online' ? 'text-emerald-500' : 'text-bloki-text-tertiary'}`}>
                  {active.status === 'online' ? 'Online' : active.status === 'away' ? 'Away' : 'Offline'}
                </p>
              </div>
            </div>
            {/* Tab toggle */}
            <div className="flex items-center gap-2">
              <div className="flex bg-bloki-bg rounded-xl p-1">
                {['messages', 'participants'].map(tab => (
                  <button key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold capitalize transition-all ${activeTab === tab ? 'bg-white text-bloki-text-primary shadow-soft' : 'text-bloki-text-tertiary hover:text-bloki-text-secondary'}`}>
                    {tab}
                  </button>
                ))}
              </div>
              <button className="w-9 h-9 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors"
                onClick={() => toast('Starting call…')}>
                <Phone size={15} />
              </button>
              <button className="w-9 h-9 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors"
                onClick={() => toast('Starting video call…')}>
                <Video size={15} />
              </button>
              {/* AI toggle */}
              <motion.button
                onClick={toggleAI}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-semibold transition-all ${currentAI.enabled ? 'bg-secondary text-white shadow-glow-secondary' : 'bg-secondary-50 text-secondary hover:bg-secondary-100'}`}
                whileTap={{ scale: 0.95 }}
                title={currentAI.enabled ? 'IA activa — click para desactivar' : 'Activar IA en este chat'}
              >
                <Sparkles size={13} />
                {currentAI.enabled ? 'IA activa' : 'IA'}
              </motion.button>
              <button className="w-9 h-9 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors"
                onClick={() => openAICopilotWith(`Draft a professional follow-up message for my client ${active.name} regarding their real estate inquiry.`)}>
                <Sparkles size={15} />
              </button>
            </div>
          </div>

          {/* AI status bar */}
          <AnimatePresence>
            {currentAI.enabled && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="px-5 py-2 bg-secondary-50 border-b border-secondary-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <motion.span className="w-2 h-2 rounded-full bg-secondary"
                      animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
                    <span className="text-[12px] font-semibold text-secondary">
                      IA respondiendo automáticamente
                      {currentAI.mode === 'study' && ' · Analizando el chat'}
                      {currentAI.mode === 'custom' && ' · Con instrucciones personalizadas'}
                    </span>
                  </div>
                  <button onClick={() => setShowAIModal(true)} className="text-[11px] text-secondary hover:underline font-medium">Editar</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Messages / Participants */}
          {activeTab === 'messages' ? (
            <>
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                {currentMessages.map((m, i) => (
                  <motion.div key={m.id}
                    className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'} items-end gap-2`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i < 5 ? i * 0.04 : 0 }}
                  >
                    {m.from === 'client' && <Avatar name={active.name} size="sm" />}
                    <div className={`max-w-xs lg:max-w-sm ${m.from === 'me' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                      {m.from === 'client' && (
                        <p className="text-[10px] text-bloki-text-tertiary ml-1">{active.name}, {m.time}</p>
                      )}
                      <div className={`px-4 py-3 rounded-2xl text-[13px] leading-relaxed ${m.from === 'me' ? 'bg-primary text-white rounded-br-sm' : 'bg-bloki-bg text-bloki-text-primary rounded-bl-sm'}`}>
                        {m.text}
                      </div>
                      {m.from === 'me' && (
                        <p className="text-[10px] text-bloki-text-tertiary mr-1">You, {m.time}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
                {sending && (
                  <div className="flex items-end gap-2">
                    <Avatar name={active.name} size="sm" />
                    <div className="bg-bloki-bg px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                      <p className="text-[11px] text-bloki-text-tertiary mr-1">{active.name.split(' ')[0]} is typing</p>
                      {[0, 0.15, 0.3].map(d => (
                        <motion.span key={d} className="w-1.5 h-1.5 rounded-full bg-bloki-text-tertiary"
                          animate={{ y: [-2, 2, -2] }} transition={{ duration: 0.8, repeat: Infinity, delay: d }} />
                      ))}
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-bloki-border flex-shrink-0">
                <div className="flex items-center gap-3 bg-bloki-bg rounded-2xl px-4 py-2.5 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary-200 transition-all">
                  <button className="text-bloki-text-tertiary hover:text-bloki-text-secondary transition-colors" onClick={() => toast('Emoji picker')}>
                    <Smile size={16} />
                  </button>
                  <input
                    className="flex-1 bg-transparent outline-none text-[13px] text-bloki-text-primary placeholder:text-bloki-text-tertiary"
                    placeholder="Write your message..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
                    disabled={sending}
                  />
                  <button className="text-bloki-text-tertiary hover:text-bloki-text-secondary transition-colors" onClick={() => toast('Attach file')}>
                    <Paperclip size={16} />
                  </button>
                  <motion.button
                    className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${input.trim() ? 'bg-primary text-white' : 'bg-bloki-border text-bloki-text-tertiary'}`}
                    onClick={sendMessage}
                    whileHover={input.trim() ? { scale: 1.05 } : {}}
                    whileTap={input.trim() ? { scale: 0.95 } : {}}
                    disabled={!input.trim() || sending}
                  >
                    <Send size={14} />
                  </motion.button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 overflow-y-auto p-5">
              <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Participants</p>
              {[active, { id: 'me', name: 'Alejandro Reyes', status: 'online', role: 'Agent' }].map(p => (
                <div key={p.id} className="flex items-center gap-3 py-2.5">
                  <Avatar name={p.name} size="sm" status={p.status} />
                  <div>
                    <p className="text-[13px] font-semibold text-bloki-text-primary">{p.name}</p>
                    <p className="text-[11px] text-bloki-text-tertiary capitalize">{p.role}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-bloki-bg/30">
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-3">
              <Send size={24} className="text-primary" />
            </div>
            <p className="text-[15px] font-semibold text-bloki-text-primary">Select a conversation</p>
          </div>
        </div>
      )}

      {/* AI context modal */}
      <AIContextModal
        open={showAIModal}
        onClose={() => setShowAIModal(false)}
        threadName={active?.name || ''}
        onActivate={handleAIActivate}
      />

      {/* ── Col 3: Shared files ── */}
      {active && (
        <div className="hidden xl:flex flex-col w-72 flex-shrink-0 bg-white">
          {/* Group/contact header */}
          <div className="p-5 border-b border-bloki-border flex-shrink-0">
            <div className="flex items-center gap-3 mb-3">
              <Avatar name={active.name} size="lg" status={active.status} />
              <div>
                <p className="text-[16px] font-bold text-bloki-text-primary">{active.name}</p>
                <p className="text-[12px] text-bloki-text-tertiary mt-0.5">Client · {active.role}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-emerald-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-semibold text-emerald-700 uppercase tracking-wider">All files</span>
                </div>
                <p className="text-[22px] font-extrabold text-emerald-700">{sharedFiles.total}</p>
              </div>
              <div className="bg-bloki-bg rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-bloki-text-tertiary" />
                  <span className="text-[10px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">All links</span>
                </div>
                <p className="text-[22px] font-extrabold text-bloki-text-secondary">{sharedFiles.links}</p>
              </div>
            </div>
          </div>

          {/* File types */}
          <div className="p-5 flex-1 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[12px] font-semibold text-bloki-text-secondary uppercase tracking-wider">File type</p>
              <button className="w-6 h-6 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
                <MoreHorizontal size={13} />
              </button>
            </div>

            {sharedFiles.byType.length > 0 ? (
              <div className="space-y-2">
                {sharedFiles.byType.map(({ label, count, size, color, Icon }, i) => (
                  <motion.button
                    key={label}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-bloki-bg transition-colors group"
                    initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                    onClick={() => toast(`Opening ${label}…`)}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: color + '18' }}>
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <p className="text-[13px] font-semibold text-bloki-text-primary">{label}</p>
                      <p className="text-[11px] text-bloki-text-tertiary">{count} files, {size}</p>
                    </div>
                    <ChevronRight size={14} className="text-bloki-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center">
                <File size={24} className="text-bloki-text-tertiary mx-auto mb-2 opacity-40" />
                <p className="text-[13px] text-bloki-text-tertiary">No shared files yet</p>
              </div>
            )}

            {/* Attach file button */}
            <button
              className="mt-4 w-full py-3 rounded-xl border-2 border-dashed border-bloki-border text-[12px] font-medium text-bloki-text-tertiary hover:border-primary-200 hover:text-primary hover:bg-primary-50/30 transition-all flex items-center justify-center gap-2"
              onClick={() => toast('Attach file to conversation')}
            >
              <Paperclip size={13} /> Share a file
            </button>
          </div>
        </div>
      )}
    </motion.div>
  )
}
