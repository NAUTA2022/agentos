import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, BookOpen, Sparkles, MessageSquare, ChevronDown, ChevronRight,
  Keyboard, Zap, Play, ExternalLink, Star, CheckCircle2, ArrowRight,
  HelpCircle, FileText, Users, Building2, DollarSign, Settings,
  BarChart3, Phone, Mail, Clock, X, PlayCircle
} from 'lucide-react'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import { useUIStore } from '@/stores/uiStore'

// ─── Data ────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: 'all',          label: 'All',           icon: BookOpen },
  { id: 'crm',          label: 'CRM',           icon: Users },
  { id: 'properties',   label: 'Properties',    icon: Building2 },
  { id: 'contracts',    label: 'Contracts',     icon: FileText },
  { id: 'rent',         label: 'Rent',          icon: DollarSign },
  { id: 'ai',           label: 'AI Tools',      icon: Sparkles },
  { id: 'settings',     label: 'Settings',      icon: Settings },
]

const FAQS = [
  {
    category: 'crm',
    q: 'How do I add a new deal to the CRM pipeline?',
    a: 'Click "Add Deal" in the top right of the CRM page, or click the + icon on any column header. Fill in the client name, property, value and priority, then click "Add Deal". You can also drag cards between columns to move deals through stages.',
  },
  {
    category: 'crm',
    q: 'Can I assign deals to specific agents?',
    a: 'Yes. When creating or editing a deal, select the agent from the "Agent" field in the form. The agent\'s name will appear on the card. Use the AI Score button to automatically rank all deals by priority.',
  },
  {
    category: 'properties',
    q: 'How do I add a new property listing?',
    a: 'Go to Properties → click "Add Property". Fill in the title, type, price, location and other details. You can also add it directly from the Dashboard. Properties appear immediately in the grid and list views.',
  },
  {
    category: 'properties',
    q: 'How do I switch between grid and list view?',
    a: 'Use the toggle in the top-right of the Properties page. Grid view shows cards with images; list view shows a compact table. Both views support search and filter.',
  },
  {
    category: 'contracts',
    q: 'How does the contract creation wizard work?',
    a: 'Click "New Contract" → follow the 6-step wizard: select type (Sale/Lease/Listing), add parties, link a property, set terms, configure payment schedule, then review and send for e-signature. Both parties receive an email notification.',
  },
  {
    category: 'contracts',
    q: 'Can I download a contract as PDF?',
    a: 'Yes. In the final "Review & Sign" step, click "Download" to save the contract. You can also open contract details from the table and click the Download button in the footer.',
  },
  {
    category: 'rent',
    q: 'How do I mark a rent payment as paid?',
    a: 'Click on any lease in the Rent table to open the detail modal. If the status is "pending" or "overdue", a "Mark as Paid" button appears. Click it to update the status immediately.',
  },
  {
    category: 'rent',
    q: 'How do I export the lease list?',
    a: 'In Rent Management, click the "Export" button in the top right of the lease table. This exports all active leases as a spreadsheet to your downloads folder.',
  },
  {
    category: 'ai',
    q: 'What can the AI Copilot do?',
    a: 'The AI Copilot can: analyze your CRM pipeline and score leads, generate property descriptions, create performance reports, draft personalized client emails, search documents semantically, and provide market insights. Open it with the Sparkles button or Cmd+K.',
  },
  {
    category: 'ai',
    q: 'How do I customize the AI agent behavior?',
    a: 'Go to Settings → AI Agent. There you can change the agent name, personality, response style, focus areas, and add custom instructions. Changes apply immediately to all new conversations.',
  },
  {
    category: 'settings',
    q: 'How do I invite a team member?',
    a: 'Go to Settings → Team & Roles → click "Invite". Enter their email and select a role (Admin, Agent, or Viewer). They\'ll receive an email invitation. You can change roles at any time from the team list.',
  },
  {
    category: 'settings',
    q: 'What roles are available and what can each do?',
    a: 'Owner: full access including billing. Admin: manage team and settings (no billing). Agent: manage properties, deals and clients. Viewer: read-only access. Click "Permissions" in the Team tab to see a full permission matrix.',
  },
]

const SHORTCUTS = [
  { keys: ['⌘', 'K'],       desc: 'Open Command Palette / AI Copilot' },
  { keys: ['⌘', '/'],       desc: 'Toggle AI Copilot panel' },
  { keys: ['⌘', 'N'],       desc: 'New task (from any page)' },
  { keys: ['Esc'],           desc: 'Close any modal or panel' },
  { keys: ['⌘', '1'],       desc: 'Go to Dashboard' },
  { keys: ['⌘', '2'],       desc: 'Go to CRM' },
  { keys: ['⌘', '3'],       desc: 'Go to Properties' },
  { keys: ['⌘', 'B'],       desc: 'Toggle sidebar' },
  { keys: ['⌘', 'Shift', 'N'], desc: 'Open Notification Center' },
]

const CHANGELOG = [
  {
    version: '2.4.0',
    date: 'Apr 30, 2026',
    tag: 'Latest',
    changes: [
      'Full Settings page with Team & Roles, AI Agent config, WhatsApp integration',
      'Drag-and-drop CRM pipeline (fixed card positioning)',
      'Redesigned Documents page with storage gauge',
      'New 3-panel Conversations UI',
    ],
  },
  {
    version: '2.3.0',
    date: 'Apr 15, 2026',
    tag: null,
    changes: [
      'Calendar timetable view with monthly grid',
      'KPI card compact number formatting (M/K suffixes)',
      'Notification center with mark-all-read',
      'Brand Settings logo upload with preview',
    ],
  },
  {
    version: '2.2.0',
    date: 'Mar 28, 2026',
    tag: null,
    changes: [
      'AI Copilot with context-aware prompts from any page',
      'Contract creation 6-step wizard with e-signature flow',
      'Rent management with payment tracking',
      'Admin dashboard with tenant management',
    ],
  },
]

const VIDEOS = [
  { id: 'v1', title: 'Getting started with BLOKI', duration: '3:42', thumb: '🎬', desc: 'A complete walkthrough of setting up your workspace, adding your first properties, and inviting teammates.', preview: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=800&q=80' },
  { id: 'v2', title: 'Setting up your CRM pipeline', duration: '5:18', thumb: '📋', desc: 'Learn how to create stages, import contacts, and automate follow-ups using the CRM kanban board.', preview: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80' },
  { id: 'v3', title: 'AI Copilot deep dive', duration: '8:05', thumb: '🤖', desc: 'Explore everything the AI Copilot can do: generate property descriptions, score leads, analyze revenue, and more.', preview: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80' },
  { id: 'v4', title: 'Contracts & e-signatures', duration: '4:30', thumb: '✍️', desc: 'Create, send, and manage contracts with built-in e-signature support. Track signing status in real time.', preview: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80' },
  { id: 'v5', title: 'Analytics & reporting', duration: '6:12', thumb: '📊', desc: 'Build custom dashboards, export reports, and understand your portfolio performance with AI-powered insights.', preview: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80' },
  { id: 'v6', title: 'WhatsApp & Conversations', duration: '4:55', thumb: '💬', desc: 'Connect your WhatsApp Business number, manage multi-channel conversations, and activate AI auto-reply.', preview: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80' },
  { id: 'v7', title: 'Team & permissions setup', duration: '3:20', thumb: '👥', desc: 'Invite team members, assign roles, and configure what each role can see and do within your workspace.', preview: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
  { id: 'v8', title: 'Property listings & sharing', duration: '5:45', thumb: '🏠', desc: 'Create beautiful property listings, build an image gallery, and share client-facing links with one click.', preview: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80' },
]

// ─── Video Player Modal ───────────────────────────────────────────────────────
function VideoPlayerModal({ video, onClose }) {
  if (!video) return null
  return (
    <AnimatePresence>
      {video && (
        <>
          <motion.div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[62]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} />
          <motion.div
            className="fixed inset-0 m-auto z-[63] bg-white rounded-card shadow-float overflow-hidden flex flex-col"
            style={{ width: 'min(760px, calc(100vw - 48px))', height: 'min(560px, calc(100vh - 48px))' }}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          >
            {/* Video area */}
            <div className="relative bg-black flex-shrink-0" style={{ height: 340 }}>
              <img src={video.preview} alt={video.title}
                className="w-full h-full object-cover opacity-60" />
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.button
                  className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center shadow-float"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => toast('Video player — connect a video hosting provider to enable')}
                >
                  <Play size={22} className="text-bloki-text-primary ml-1" fill="currentColor" />
                </motion.button>
              </div>
              {/* Close */}
              <button onClick={onClose}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors">
                <X size={14} />
              </button>
              {/* Duration badge */}
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-semibold backdrop-blur-sm flex items-center gap-1">
                <Clock size={10} /> {video.duration}
              </div>
              {/* Emoji thumb */}
              <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-xl shadow-soft">
                {video.thumb}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 overflow-y-auto p-6">
              <h2 className="text-[20px] font-bold text-bloki-text-primary mb-2">{video.title}</h2>
              <p className="text-[14px] text-bloki-text-secondary leading-relaxed mb-5">{video.desc}</p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toast('Video player — connect a video hosting provider to enable')}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Play size={13} fill="white" /> Watch now
                </button>
                <button
                  onClick={() => { toast.success('Added to watch list!') }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-bloki-border text-[13px] font-medium text-bloki-text-secondary hover:bg-bloki-bg transition-colors"
                >
                  <Star size={13} /> Save for later
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ─── Video Library Modal ──────────────────────────────────────────────────────
function VideoLibraryModal({ open, onClose, onPlay }) {
  if (!open) return null
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} />
          <motion.div
            className="fixed inset-0 m-auto z-[61] bg-white rounded-card shadow-float overflow-hidden flex flex-col"
            style={{ width: 'min(860px, calc(100vw - 48px))', height: 'min(640px, calc(100vh - 48px))' }}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-bloki-border flex-shrink-0">
              <div>
                <h2 className="text-[17px] font-bold text-bloki-text-primary">Video Tutorials</h2>
                <p className="text-[12px] text-bloki-text-tertiary mt-0.5">{VIDEOS.length} tutorials · Learn at your own pace</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-all">
                <X size={15} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {VIDEOS.map((v, i) => (
                  <motion.button
                    key={v.id}
                    className="flex gap-4 p-4 rounded-2xl border border-bloki-border hover:border-primary-200 hover:bg-primary-50/20 transition-all text-left group"
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    onClick={() => { onPlay(v); onClose() }}
                  >
                    {/* Thumbnail */}
                    <div className="relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-bloki-bg">
                      <img src={v.preview} alt={v.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center">
                          <Play size={11} className="text-bloki-text-primary ml-0.5" fill="currentColor" />
                        </div>
                      </div>
                      <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-black/60 text-white text-[9px] font-semibold">
                        {v.duration}
                      </div>
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-bloki-text-primary leading-snug mb-1">{v.title}</p>
                      <p className="text-[11px] text-bloki-text-tertiary line-clamp-2 leading-relaxed">{v.desc}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <Clock size={10} className="text-bloki-text-tertiary" />
                        <span className="text-[10px] text-bloki-text-tertiary">{v.duration}</span>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FAQItem({ q, a, delay = 0 }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      className="border-b border-bloki-border last:border-0"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left gap-4 hover:text-primary transition-colors"
      >
        <span className="text-[14px] font-medium text-bloki-text-primary">{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
          <ChevronDown size={16} className="text-bloki-text-tertiary" />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-[13px] text-bloki-text-secondary leading-relaxed pr-8">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function HelpPage() {
  const { openAICopilotWith } = useUIStore()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [showChangelog, setShowChangelog] = useState(false)
  const [playingVideo, setPlayingVideo] = useState(null)
  const [showVideoLibrary, setShowVideoLibrary] = useState(false)

  const filtered = FAQS.filter(f => {
    const matchCat = activeCategory === 'all' || f.category === activeCategory
    const matchSearch = !search || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const handleAskAI = () => {
    const q = search.trim()
    if (q) {
      openAICopilotWith(`Help me with: ${q}`)
    } else {
      openAICopilotWith('I need help using BLOKI. What are the most important features I should know about?')
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-h2 font-heading font-bold text-bloki-text-primary">Help & Docs</h1>
        <p className="text-body text-bloki-text-secondary mt-1">Find answers, learn features, and get support</p>
      </div>

      {/* Hero search */}
      <motion.div
        className="bloki-card p-6 lg:p-8 mb-8 bg-gradient-to-br from-secondary-50 to-primary-50 relative overflow-hidden"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="absolute w-64 h-64 rounded-full bg-secondary/8 blur-3xl -top-16 -right-16 pointer-events-none" />
        <div className="relative">
          <h2 className="text-h4 font-heading font-bold text-bloki-text-primary mb-1.5">How can we help?</h2>
          <p className="text-[14px] text-bloki-text-secondary mb-5">Search the docs or ask the AI Copilot directly.</p>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
              <input
                className="bloki-input w-full pl-11 bg-white/80"
                placeholder="Search docs, FAQs, shortcuts..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAskAI()}
              />
            </div>
            <Button variant="ai" size="sm" icon={Sparkles} onClick={handleAskAI}>Ask AI</Button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="xl:col-span-2 space-y-6">
          {/* FAQ */}
          <div className="bloki-card p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[16px] font-semibold font-heading text-bloki-text-primary">Frequently Asked Questions</h2>
              <span className="text-[12px] text-bloki-text-tertiary">{filtered.length} articles</span>
            </div>

            {/* Category filter */}
            <div className="flex gap-1.5 flex-wrap mb-5">
              {CATEGORIES.map(cat => {
                const Icon = cat.icon
                const active = activeCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-medium transition-all ${active ? 'bg-primary text-white' : 'bg-bloki-bg text-bloki-text-secondary hover:bg-primary-50 hover:text-primary'}`}
                  >
                    <Icon size={12} />{cat.label}
                  </button>
                )
              })}
            </div>

            {filtered.length === 0 ? (
              <div className="py-12 text-center">
                <HelpCircle size={32} className="text-bloki-text-tertiary mx-auto mb-3 opacity-40" />
                <p className="text-[14px] text-bloki-text-secondary mb-3">No results for "{search}"</p>
                <Button variant="secondary" size="sm" icon={Sparkles} onClick={handleAskAI}>Ask AI instead</Button>
              </div>
            ) : (
              <div>
                {filtered.map((f, i) => (
                  <FAQItem key={f.q} q={f.q} a={f.a} delay={i * 0.04} />
                ))}
              </div>
            )}
          </div>

          {/* Keyboard shortcuts */}
          <div className="bloki-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Keyboard size={16} className="text-bloki-text-secondary" />
              <h2 className="text-[16px] font-semibold font-heading text-bloki-text-primary">Keyboard Shortcuts</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SHORTCUTS.map((s, i) => (
                <motion.div
                  key={s.desc}
                  className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-bloki-bg transition-colors"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <span className="text-[13px] text-bloki-text-secondary">{s.desc}</span>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {s.keys.map((k, ki) => (
                      <span key={ki} className="px-1.5 py-0.5 rounded-md bg-bloki-bg border border-bloki-border text-[11px] font-mono font-semibold text-bloki-text-secondary">{k}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Video tutorials */}
          <div className="bloki-card p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Play size={16} className="text-bloki-text-secondary" />
                <h2 className="text-[16px] font-semibold font-heading text-bloki-text-primary">Video Tutorials</h2>
              </div>
              <button onClick={() => setShowVideoLibrary(true)} className="text-[12px] text-primary font-medium flex items-center gap-1 hover:underline">
                View all <ArrowRight size={11} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {VIDEOS.map((v, i) => (
                <motion.button
                  key={v.title}
                  className="flex items-center gap-3 p-3.5 rounded-xl border border-bloki-border hover:border-primary-200 hover:bg-primary-50/30 transition-all text-left group"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  onClick={() => setPlayingVideo(v)}
                >
                  <div className="w-10 h-10 rounded-xl bg-bloki-bg flex items-center justify-center text-[20px] flex-shrink-0 group-hover:bg-primary-100 transition-colors">
                    {v.thumb}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-bloki-text-primary truncate">{v.title}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Clock size={10} className="text-bloki-text-tertiary" />
                      <span className="text-[11px] text-bloki-text-tertiary">{v.duration}</span>
                    </div>
                  </div>
                  <Play size={14} className="text-bloki-text-tertiary group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all flex-shrink-0" />
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Quick links */}
          <div className="bloki-card p-5">
            <h3 className="text-[14px] font-semibold text-bloki-text-primary mb-4">Quick Links</h3>
            <div className="space-y-1">
              {[
                { label: 'Getting started guide', icon: Zap, color: 'text-primary' },
                { label: 'API documentation', icon: FileText, color: 'text-secondary' },
                { label: 'Release notes', icon: Star, color: 'text-amber-500' },
                { label: 'Status page', icon: CheckCircle2, color: 'text-emerald-500' },
                { label: 'Community forum', icon: Users, color: 'text-blue-500' },
              ].map(link => {
                const Icon = link.icon
                return (
                  <button
                    key={link.label}
                    onClick={() => toast(`Opening: ${link.label}`)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-bloki-bg transition-colors group text-left"
                  >
                    <Icon size={14} className={link.color} />
                    <span className="text-[13px] text-bloki-text-secondary group-hover:text-bloki-text-primary transition-colors flex-1">{link.label}</span>
                    <ArrowRight size={12} className="text-bloki-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Contact support */}
          <div className="bloki-card p-5">
            <h3 className="text-[14px] font-semibold text-bloki-text-primary mb-1">Contact Support</h3>
            <p className="text-[12px] text-bloki-text-secondary mb-4">Our team responds within 2 business hours.</p>
            <div className="space-y-2">
              <button
                onClick={() => openAICopilotWith('I need help from the BLOKI support team. What information should I provide to describe my issue?')}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-primary-50 hover:bg-primary-100 transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-primary">AI Assistant</p>
                  <p className="text-[11px] text-bloki-text-secondary">Instant help, 24/7</p>
                </div>
              </button>
              <button
                onClick={() => toast('Opening live chat...')}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-bloki-bg transition-colors text-left border border-bloki-border"
              >
                <div className="w-8 h-8 rounded-lg bg-bloki-bg flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={14} className="text-bloki-text-secondary" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-bloki-text-primary">Live Chat</p>
                  <p className="text-[11px] text-bloki-text-tertiary">Mon–Fri, 9am–6pm</p>
                </div>
              </button>
              <button
                onClick={() => { navigator.clipboard?.writeText('soporte@bloki.mx'); toast.success('Email copied!') }}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-bloki-bg transition-colors text-left border border-bloki-border"
              >
                <div className="w-8 h-8 rounded-lg bg-bloki-bg flex items-center justify-center flex-shrink-0">
                  <Mail size={14} className="text-bloki-text-secondary" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-bloki-text-primary">Email Us</p>
                  <p className="text-[11px] text-bloki-text-tertiary">soporte@bloki.mx</p>
                </div>
              </button>
              <button
                onClick={() => toast('Calling support line...')}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-bloki-bg transition-colors text-left border border-bloki-border"
              >
                <div className="w-8 h-8 rounded-lg bg-bloki-bg flex items-center justify-center flex-shrink-0">
                  <Phone size={14} className="text-bloki-text-secondary" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-bloki-text-primary">Phone</p>
                  <p className="text-[11px] text-bloki-text-tertiary">+52 55 1234 5678</p>
                </div>
              </button>
            </div>
          </div>

          {/* Changelog */}
          <div className="bloki-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] font-semibold text-bloki-text-primary">What's New</h3>
              <button onClick={() => setShowChangelog(!showChangelog)} className="text-[11px] text-primary font-medium">
                {showChangelog ? 'Show less' : 'Show all'}
              </button>
            </div>
            <div className="space-y-4">
              {(showChangelog ? CHANGELOG : CHANGELOG.slice(0, 1)).map((release, i) => (
                <div key={release.version}>
                  {i > 0 && <div className="border-t border-bloki-border my-4" />}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[12px] font-bold text-bloki-text-primary">v{release.version}</span>
                    {release.tag && (
                      <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-primary text-white">{release.tag}</span>
                    )}
                    <span className="text-[11px] text-bloki-text-tertiary ml-auto">{release.date}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {release.changes.map((c, ci) => (
                      <li key={ci} className="flex items-start gap-2 text-[12px] text-bloki-text-secondary">
                        <CheckCircle2 size={12} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <VideoPlayerModal video={playingVideo} onClose={() => setPlayingVideo(null)} />
      <VideoLibraryModal
        open={showVideoLibrary}
        onClose={() => setShowVideoLibrary(false)}
        onPlay={(v) => setPlayingVideo(v)}
      />
    </motion.div>
  )
}
