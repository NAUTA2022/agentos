import { useState } from 'react'
import { motion, AnimatePresence, Reorder } from 'framer-motion'
import { Plus, GripVertical, Eye, Save, Sparkles, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'
import { useUIStore } from '@/stores/uiStore'

const SECTION_TYPES = [
  { id: 'hero', label: 'Hero', icon: '🏠' },
  { id: 'features', label: 'Features', icon: '✨' },
  { id: 'stats', label: 'Stats', icon: '📊' },
  { id: 'pricing', label: 'Pricing', icon: '💰' },
  { id: 'testimonials', label: 'Testimonials', icon: '💬' },
  { id: 'faq', label: 'FAQ', icon: '❓' },
  { id: 'contact', label: 'Contact', icon: '📧' },
]

const INITIAL_SECTIONS = [
  { id: 's1', type: 'hero', label: 'Hero', enabled: true },
  { id: 's2', type: 'features', label: 'Features', enabled: true },
  { id: 's3', type: 'stats', label: 'Stats', enabled: true },
  { id: 's4', type: 'pricing', label: 'Pricing', enabled: false },
]

function HeroEditor() {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Headline</label>
        <input className="bloki-input w-full text-[15px]" defaultValue="The Future of Real Estate Management" />
      </div>
      <div>
        <label className="block text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Subheadline</label>
        <textarea className="bloki-input w-full resize-none h-20 text-[14px]" defaultValue="BLOKI brings together your properties, clients, contracts and AI in one beautiful platform." />
      </div>
      <div>
        <label className="block text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Primary CTA</label>
        <input className="bloki-input w-full" defaultValue="Start Free Trial" />
      </div>
      <div>
        <label className="block text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Secondary CTA</label>
        <input className="bloki-input w-full" defaultValue="Watch Demo" />
      </div>
      <div>
        <label className="block text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Background Gradient</label>
        <div className="flex gap-3">
          <input type="color" defaultValue="#FF5A1F" className="w-10 h-10 rounded-xl border border-bloki-border cursor-pointer" />
          <input type="color" defaultValue="#7C6CFF" className="w-10 h-10 rounded-xl border border-bloki-border cursor-pointer" />
          <input className="bloki-input flex-1 text-[13px]" defaultValue="135deg" placeholder="Angle" />
        </div>
      </div>
    </div>
  )
}

function SectionEditor({ section }) {
  const { openAICopilotWith } = useUIStore()

  const handleGenerateWithAI = () => {
    const prompts = {
      features: 'Write compelling feature highlights for a real estate SaaS platform. Include 3-4 key features with titles, icons, and short descriptions.',
      stats: 'Generate impressive stats and social proof numbers for a real estate platform (properties managed, agents, revenue, etc.).',
      pricing: 'Create a pricing table with 3 tiers (Starter, Pro, Enterprise) for a real estate management SaaS. Include features per tier.',
      testimonials: 'Write 3 realistic testimonials from real estate agents and brokers who use our platform. Include names, roles, and companies.',
      faq: 'Write 5 frequently asked questions and answers for a real estate SaaS platform landing page.',
      contact: 'Write copy for a contact/demo request section of a real estate SaaS landing page.',
    }
    const prompt = prompts[section.type] || `Write content for the ${section.label} section of a real estate SaaS landing page.`
    openAICopilotWith(prompt)
  }

  if (section.type === 'hero') return <HeroEditor />
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Section Title</label>
        <input className="bloki-input w-full" placeholder={`${section.label} title...`} />
      </div>
      <div>
        <label className="block text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Description</label>
        <textarea className="bloki-input w-full resize-none h-20" placeholder="Section description..." />
      </div>
      <Button variant="ai" size="sm" icon={Sparkles} onClick={handleGenerateWithAI}>
        Generate with AI
      </Button>
    </div>
  )
}

export default function LandingBuilderPage() {
  const [sections, setSections] = useState(INITIAL_SECTIONS)
  const [active, setActive] = useState(sections[0])
  const [previewMode, setPreviewMode] = useState(false)
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [published, setPublished] = useState(false)

  const toggleSection = (id) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s))
  }

  const addSection = (type) => {
    const t = SECTION_TYPES.find(st => st.id === type)
    const newSection = { id: `s${Date.now()}`, type, label: t.label, enabled: true }
    setSections(prev => [...prev, newSection])
    setActive(newSection)
  }

  const handleSaveDraft = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 700))
    setSaving(false)
    toast.success('Draft saved!', { icon: '💾' })
  }

  const handlePublish = async () => {
    if (publishing || published) return
    setPublishing(true)
    await new Promise(r => setTimeout(r, 1400))
    setPublishing(false)
    setPublished(true)
    toast.success('Landing page published!', { icon: '🚀' })
    // Reset after 3s so they can publish again
    setTimeout(() => setPublished(false), 3000)
  }

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Left Panel — Sections */}
      <div className="w-72 flex-shrink-0 bg-white border-r border-bloki-border flex flex-col">
        <div className="p-4 border-b border-bloki-border">
          <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-widest mb-3">Page Sections</p>
          <Reorder.Group axis="y" values={sections} onReorder={setSections} className="space-y-1.5">
            {sections.map((section) => (
              <Reorder.Item key={section.id} value={section}>
                <motion.div
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${active?.id === section.id ? 'bg-primary-50 border border-primary-100' : 'hover:bg-bloki-bg'}`}
                  onClick={() => setActive(section)}
                >
                  <GripVertical size={14} className="text-bloki-text-tertiary cursor-grab" />
                  <span className="text-base leading-none">{SECTION_TYPES.find(t => t.id === section.type)?.icon}</span>
                  <span className="text-[13px] font-medium text-bloki-text-primary flex-1">{section.label}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleSection(section.id) }}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${section.enabled ? 'bg-primary border-primary' : 'border-bloki-border'}`}
                  >
                    {section.enabled && <span className="w-2 h-2 rounded-full bg-white" />}
                  </button>
                </motion.div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>

        <div className="p-4 border-b border-bloki-border">
          <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-widest mb-3">Add Section</p>
          <div className="grid grid-cols-3 gap-1.5">
            {SECTION_TYPES.filter(t => !sections.find(s => s.type === t.id)).map(t => (
              <button
                key={t.id}
                onClick={() => addSection(t.id)}
                className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-primary-50 transition-colors text-center"
              >
                <span className="text-lg">{t.icon}</span>
                <span className="text-[10px] text-bloki-text-secondary">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1" />

        <div className="p-4 space-y-2">
          <Button variant="ghost" size="sm" className="w-full" loading={saving} onClick={handleSaveDraft}>
            Save Draft
          </Button>
          <motion.button
            className={`w-full h-9 rounded-xl text-[13px] font-semibold flex items-center justify-center gap-2 transition-all ${
              published
                ? 'bg-emerald-500 text-white'
                : 'bg-gradient-primary text-white hover:opacity-90'
            }`}
            onClick={handlePublish}
            whileTap={{ scale: 0.97 }}
          >
            <AnimatePresence mode="wait">
              {publishing ? (
                <motion.div
                  key="loading"
                  className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                />
              ) : published ? (
                <motion.div
                  key="done"
                  className="flex items-center gap-1.5"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle size={14} /> Published!
                </motion.div>
              ) : (
                <motion.div
                  key="publish"
                  className="flex items-center gap-1.5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Save size={13} /> Publish
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Center — Editor */}
      <div className="flex-1 flex flex-col overflow-hidden border-r border-bloki-border">
        <div className="h-12 px-4 flex items-center justify-between border-b border-bloki-border bg-bloki-bg/50 flex-shrink-0">
          <span className="text-[13px] font-medium text-bloki-text-secondary">
            Editing: <span className="text-bloki-text-primary">{active?.label}</span>
          </span>
          <button
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center gap-1.5 text-[12px] font-medium text-primary hover:text-primary-600 transition-colors"
          >
            <Eye size={13} /> {previewMode ? 'Edit' : 'Preview'}
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {active && !previewMode && (
            <motion.div key={active.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="text-[16px] font-semibold font-heading mb-5">{active.label} Settings</h2>
              <SectionEditor section={active} />
            </motion.div>
          )}
          {previewMode && (
            <div className="text-center py-20 text-bloki-text-tertiary">
              <Eye size={32} className="mx-auto mb-3 text-bloki-border-md" />
              <p className="text-[14px]">Live preview renders here</p>
            </div>
          )}
        </div>
      </div>

      {/* Right — Live Preview */}
      <div className="w-80 flex-shrink-0 bg-bloki-bg flex flex-col">
        <div className="h-12 px-4 flex items-center justify-between border-b border-bloki-border bg-white flex-shrink-0">
          <span className="text-[12px] font-medium text-bloki-text-secondary">Live Preview</span>
          <span className="text-[10px] text-bloki-text-tertiary px-2 py-1 rounded-lg bg-bloki-bg">Mobile</span>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-2xl shadow-card overflow-hidden" style={{ transform: 'scale(0.85)', transformOrigin: 'top center' }}>
            {sections.filter(s => s.enabled).map(s => (
              <div
                key={s.id}
                className={`p-6 border-b border-bloki-border ${active?.id === s.id ? 'ring-2 ring-primary ring-inset' : ''} ${s.type === 'hero' ? 'bg-gradient-to-br from-primary-50 to-secondary-50 min-h-[120px]' : ''}`}
                onClick={() => setActive(s)}
                style={{ cursor: 'pointer' }}
              >
                <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-widest">{s.label}</p>
                {s.type === 'hero' && <p className="text-[14px] font-bold text-bloki-text-primary mt-1">The Future of Real Estate</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
