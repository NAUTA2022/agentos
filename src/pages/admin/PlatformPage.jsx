import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Palette, Type, Globe, Layout, Edit3, Eye, Monitor,
  Smartphone, Tablet, Check, X, Plus, Trash2, ChevronDown,
  ChevronUp, Star, Zap, Crown, Package,
  DollarSign, Users, Building2, Sparkles, FileText, Bell,
  Shield, BarChart3, Bot, Phone, MessageSquare, Upload,
  ExternalLink, Lock, CheckCircle, AlertCircle, Save
} from 'lucide-react'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'

// ─── Sub-components ──────────────────────────────────────────────────────────
function SectionCard({ title, subtitle, children, action, noPad }) {
  return (
    <div className="bg-white rounded-card border border-bloki-border mb-6">
      <div className={cn('flex items-start justify-between', noPad ? 'px-6 pt-6 pb-4' : 'px-6 py-5 border-b border-bloki-border')}>
        <div>
          <h3 className="text-[15px] font-semibold text-bloki-text-primary">{title}</h3>
          {subtitle && <p className="text-[13px] text-bloki-text-secondary mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {!noPad && <div className="p-6">{children}</div>}
      {noPad && children}
    </div>
  )
}

function Toggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={cn(
        'relative inline-flex w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0',
        value ? 'bg-primary' : 'bg-bloki-border'
      )}
    >
      <span className={cn(
        'absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200',
        value ? 'translate-x-5' : 'translate-x-0'
      )} />
    </button>
  )
}

function FieldGroup({ label, children }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">{label}</label>
      {children}
    </div>
  )
}

// ─── Tab: Platform Branding ───────────────────────────────────────────────────
const FONT_OPTIONS = ['Plus Jakarta Sans', 'Inter', 'Poppins', 'DM Sans', 'Sora', 'Nunito', 'Outfit', 'Roboto']

function BrandingTab() {
  const [saving, setSaving] = useState(false)
  const [colors, setColors] = useState({
    primary:    '#6C5CE7',
    secondary:  '#A29BFE',
    accent:     '#00B894',
    background: '#F6F5FF',
    text:       '#1A1A2E',
  })
  const [fonts, setFonts] = useState({ heading: 'Plus Jakarta Sans', body: 'Inter' })
  const [logo, setLogo] = useState(null)

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    setSaving(false)
    toast.success('Platform branding saved and applied!')
  }

  return (
    <div>
      {/* Logo */}
      <SectionCard title="Platform Logo" subtitle="Used in the main navigation, emails, and public pages">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 shadow-card">
            {logo ? (
              <img src={logo} alt="logo" className="w-full h-full object-contain rounded-2xl p-2" />
            ) : (
              <span className="text-white font-black text-[22px] tracking-tight">B</span>
            )}
          </div>
          <div>
            <p className="text-[14px] font-semibold text-bloki-text-primary mb-1">BLOKI Platform</p>
            <p className="text-[12px] text-bloki-text-tertiary mb-3">PNG or SVG · recommended 512×512</p>
            <div className="flex gap-2">
              <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-bloki-border text-[12px] font-medium text-bloki-text-secondary hover:bg-bloki-bg transition-colors cursor-pointer">
                <Upload size={12} /> Upload logo
                <input type="file" accept="image/*" className="hidden" onChange={e => {
                  const f = e.target.files?.[0]
                  if (f) setLogo(URL.createObjectURL(f))
                }} />
              </label>
              {logo && (
                <button onClick={() => setLogo(null)} className="px-3 py-1.5 rounded-xl text-[12px] font-medium text-red-500 hover:bg-red-50 transition-colors">
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Colors */}
      <SectionCard title="Brand Colors" subtitle="Core palette applied globally across the platform">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { key: 'primary',    label: 'Primary',    hint: 'Main CTAs, nav highlights' },
            { key: 'secondary',  label: 'Secondary',  hint: 'Accents, AI elements' },
            { key: 'accent',     label: 'Accent',     hint: 'Success, confirmations' },
            { key: 'background', label: 'Background', hint: 'App background tint' },
            { key: 'text',       label: 'Text',       hint: 'Primary text color' },
          ].map(({ key, label, hint }) => (
            <div key={key} className="flex items-center gap-3 p-3 rounded-xl border border-bloki-border bg-bloki-bg">
              <div className="relative flex-shrink-0">
                <div
                  className="w-10 h-10 rounded-xl border border-bloki-border shadow-sm"
                  style={{ background: colors[key] }}
                />
                <input
                  type="color"
                  value={colors[key]}
                  onChange={e => setColors(c => ({ ...c, [key]: e.target.value }))}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-bloki-text-primary">{label}</p>
                <p className="text-[11px] font-mono text-bloki-text-tertiary">{colors[key]}</p>
                <p className="text-[10px] text-bloki-text-tertiary truncate">{hint}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Live preview chip */}
        <div className="mt-5 p-4 rounded-2xl bg-bloki-bg border border-bloki-border">
          <p className="text-[11px] text-bloki-text-tertiary uppercase tracking-wider font-semibold mb-3">Color preview</p>
          <div className="flex items-center gap-3 flex-wrap">
            {Object.entries(colors).map(([key, val]) => (
              <div key={key} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-md border border-bloki-border" style={{ background: val }} />
                <span className="text-[11px] text-bloki-text-secondary capitalize">{key}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      {/* Typography */}
      <SectionCard title="Typography" subtitle="Platform-wide font settings">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldGroup label="Heading font">
            <select
              className="bloki-input w-full"
              value={fonts.heading}
              onChange={e => setFonts(f => ({ ...f, heading: e.target.value }))}
            >
              {FONT_OPTIONS.map(f => <option key={f}>{f}</option>)}
            </select>
          </FieldGroup>
          <FieldGroup label="Body font">
            <select
              className="bloki-input w-full"
              value={fonts.body}
              onChange={e => setFonts(f => ({ ...f, body: e.target.value }))}
            >
              {FONT_OPTIONS.map(f => <option key={f}>{f}</option>)}
            </select>
          </FieldGroup>
        </div>
        <div className="mt-4 p-5 rounded-2xl bg-bloki-bg border border-bloki-border">
          <p className="text-[11px] text-bloki-text-tertiary uppercase tracking-wider font-semibold mb-3">Live preview</p>
          <p className="text-[26px] font-bold text-bloki-text-primary leading-tight mb-2" style={{ fontFamily: fonts.heading }}>
            The Future of Real Estate Management
          </p>
          <p className="text-[14px] text-bloki-text-secondary leading-relaxed" style={{ fontFamily: fonts.body }}>
            BLOKI is the all-in-one platform designed for modern real estate professionals. Manage properties, clients, contracts, and analytics from a single workspace.
          </p>
        </div>
      </SectionCard>

      <div className="flex justify-end gap-3">
        <button
          onClick={() => toast('Branding reset to defaults')}
          className="px-4 py-2.5 rounded-xl text-[13px] font-medium text-bloki-text-secondary border border-bloki-border hover:bg-bloki-bg transition-colors"
        >
          Reset defaults
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60"
        >
          {saving ? (
            <>
              <motion.span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
              Saving...
            </>
          ) : (
            <><Save size={14} /> Save branding</>
          )}
        </button>
      </div>
    </div>
  )
}

// ─── Tab: Landing Page Editor ─────────────────────────────────────────────────
const LANDING_SECTIONS = [
  { id: 'hero',       label: 'Hero',           desc: 'Main headline, subtext, CTA buttons',    preview: 'from-violet-600 to-purple-700', enabled: true },
  { id: 'features',   label: 'Features',        desc: 'Key platform capabilities grid',         preview: 'from-sky-500 to-blue-600',      enabled: true },
  { id: 'pricing',    label: 'Pricing',         desc: 'Plans and pricing table',                preview: 'from-emerald-500 to-teal-600',  enabled: true },
  { id: 'testimonials',label: 'Testimonials',   desc: 'Client success stories',                 preview: 'from-amber-500 to-orange-600',  enabled: false },
  { id: 'cta',        label: 'CTA Banner',      desc: 'Bottom conversion section',              preview: 'from-rose-500 to-pink-600',     enabled: true },
  { id: 'footer',     label: 'Footer',          desc: 'Links, legal, social media',             preview: 'from-slate-600 to-slate-800',   enabled: true },
]

function LandingTab() {
  const [preview, setPreview] = useState('desktop')
  const [sections, setSections] = useState(LANDING_SECTIONS)
  const [editing, setEditing] = useState(null)
  const [hero, setHero] = useState({
    headline: 'The Future of Real Estate Management',
    subtext: 'BLOKI unifies your properties, clients, contracts, and AI analytics into one powerful workspace.',
    cta1: 'Start for free',
    cta2: 'Watch demo',
    badge: 'Now with AI Copilot',
  })

  const toggleSection = (id) => {
    setSections(s => s.map(sec => sec.id === id ? { ...sec, enabled: !sec.enabled } : sec))
  }

  return (
    <div>
      {/* Toolbar */}
      <SectionCard
        title="Landing Page Editor"
        subtitle="Customize the main platform landing page seen by new visitors"
        action={
          <div className="flex items-center gap-2">
            {/* Viewport toggle */}
            <div className="flex items-center gap-1 p-1 bg-bloki-bg rounded-xl border border-bloki-border">
              {[
                { id: 'desktop', icon: Monitor },
                { id: 'tablet', icon: Tablet },
                { id: 'mobile', icon: Smartphone },
              ].map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setPreview(id)}
                  className={cn('w-8 h-8 rounded-lg flex items-center justify-center transition-all', preview === id ? 'bg-white shadow-soft text-bloki-text-primary' : 'text-bloki-text-tertiary hover:text-bloki-text-secondary')}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
            <button
              onClick={() => toast('Opening live preview...')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-bloki-border text-[12px] font-medium text-bloki-text-secondary hover:bg-bloki-bg transition-colors"
            >
              <Eye size={12} /> Preview
            </button>
            <button
              onClick={() => toast.success('Landing page published!')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-[12px] font-semibold hover:bg-primary/90 transition-colors"
            >
              <Globe size={12} /> Publish
            </button>
          </div>
        }
      >
        {null}
      </SectionCard>

      {/* Section manager */}
      <div className="bg-white rounded-card border border-bloki-border mb-6 overflow-hidden">
        <div className="px-6 py-4 border-b border-bloki-border">
          <h3 className="text-[15px] font-semibold text-bloki-text-primary">Page Sections</h3>
          <p className="text-[13px] text-bloki-text-secondary mt-0.5">Toggle and edit each section of your landing page</p>
        </div>
        <div className="divide-y divide-bloki-border">
          {sections.map((sec, i) => (
            <div key={sec.id} className="flex items-center gap-4 px-6 py-4 hover:bg-bloki-bg/50 transition-colors group">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${sec.preview} flex items-center justify-center flex-shrink-0`}>
                <Layout size={15} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold text-bloki-text-primary">{sec.label}</p>
                <p className="text-[12px] text-bloki-text-tertiary">{sec.desc}</p>
              </div>
              <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => setEditing(editing === sec.id ? null : sec.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-bloki-border text-[12px] font-medium text-bloki-text-secondary hover:text-primary hover:border-primary-200 transition-all"
                >
                  <Edit3 size={11} /> Edit
                </button>
              </div>
              <Toggle value={sec.enabled} onChange={() => toggleSection(sec.id)} />
            </div>
          ))}
        </div>
      </div>

      {/* Hero editor (expandable) */}
      <AnimatePresence>
        {editing === 'hero' && (
          <motion.div
            className="bg-white rounded-card border border-bloki-border mb-6 overflow-hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div className="px-6 py-4 border-b border-bloki-border flex items-center justify-between">
              <div>
                <h3 className="text-[15px] font-semibold text-bloki-text-primary">Hero Section Editor</h3>
                <p className="text-[12px] text-bloki-text-tertiary mt-0.5">Edit headline, subtext and call-to-action buttons</p>
              </div>
              <button onClick={() => setEditing(null)} className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
                <X size={15} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <FieldGroup label="Badge text">
                <input className="bloki-input w-full" value={hero.badge} onChange={e => setHero(h => ({ ...h, badge: e.target.value }))} />
              </FieldGroup>
              <FieldGroup label="Main headline">
                <input className="bloki-input w-full text-[16px] font-semibold" value={hero.headline} onChange={e => setHero(h => ({ ...h, headline: e.target.value }))} />
              </FieldGroup>
              <FieldGroup label="Subtext / description">
                <textarea
                  className="bloki-input w-full resize-none" rows={3}
                  value={hero.subtext}
                  onChange={e => setHero(h => ({ ...h, subtext: e.target.value }))}
                />
              </FieldGroup>
              <div className="grid grid-cols-2 gap-4">
                <FieldGroup label="Primary CTA">
                  <input className="bloki-input w-full" value={hero.cta1} onChange={e => setHero(h => ({ ...h, cta1: e.target.value }))} />
                </FieldGroup>
                <FieldGroup label="Secondary CTA">
                  <input className="bloki-input w-full" value={hero.cta2} onChange={e => setHero(h => ({ ...h, cta2: e.target.value }))} />
                </FieldGroup>
              </div>
              {/* Preview */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-secondary-50 to-primary-50 border border-primary-100">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-primary mb-3">Live preview</p>
                <span className="inline-flex px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-semibold mb-3">✨ {hero.badge}</span>
                <p className="text-[22px] font-black text-bloki-text-primary leading-tight mb-2">{hero.headline}</p>
                <p className="text-[13px] text-bloki-text-secondary mb-4">{hero.subtext}</p>
                <div className="flex gap-2">
                  <span className="px-4 py-2 rounded-xl bg-primary text-white text-[12px] font-semibold">{hero.cta1}</span>
                  <span className="px-4 py-2 rounded-xl border border-bloki-border text-[12px] font-medium text-bloki-text-secondary">{hero.cta2}</span>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button onClick={() => setEditing(null)} className="px-4 py-2.5 rounded-xl text-[13px] font-medium text-bloki-text-secondary border border-bloki-border hover:bg-bloki-bg transition-colors">Cancel</button>
                <button onClick={() => { toast.success('Hero section saved!'); setEditing(null) }} className="px-5 py-2.5 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-colors">Save section</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline editor fallback for other sections */}
      {editing && editing !== 'hero' && (
        <div className="bg-white rounded-card border border-bloki-border mb-6 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-semibold text-bloki-text-primary capitalize">{editing} Editor</h3>
            <button onClick={() => setEditing(null)} className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
              <X size={15} />
            </button>
          </div>
          <div className="p-8 rounded-2xl bg-bloki-bg border border-dashed border-bloki-border text-center">
            <Layout size={28} className="text-bloki-text-tertiary mx-auto mb-3" />
            <p className="text-[14px] font-semibold text-bloki-text-primary mb-1 capitalize">{editing} section editor</p>
            <p className="text-[12px] text-bloki-text-tertiary">Visual editor for this section — connect your content management system or edit directly</p>
            <button onClick={() => { toast.success('Section updated!'); setEditing(null) }} className="mt-4 px-5 py-2 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-colors">Save section</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Tab: Membership Plans ────────────────────────────────────────────────────
const FEATURE_MATRIX = [
  { key: 'properties',    label: 'Property listings',     icon: Building2,    category: 'Core' },
  { key: 'crm',           label: 'CRM & Pipeline',        icon: Users,        category: 'Core' },
  { key: 'contracts',     label: 'Contract management',   icon: FileText,     category: 'Core' },
  { key: 'analytics',     label: 'Analytics dashboard',   icon: BarChart3,    category: 'Core' },
  { key: 'ai_copilot',    label: 'AI Copilot',            icon: Sparkles,     category: 'AI' },
  { key: 'ai_voice',      label: 'Voice cloning (ElevenLabs)', icon: Bot,     category: 'AI' },
  { key: 'ai_insights',   label: 'AI Lead scoring',       icon: Zap,          category: 'AI' },
  { key: 'whatsapp',      label: 'WhatsApp Business API', icon: Phone,        category: 'Channels' },
  { key: 'email_auto',    label: 'Email automation',      icon: MessageSquare, category: 'Channels' },
  { key: 'custom_domain', label: 'Custom domain',         icon: Globe,        category: 'Branding' },
  { key: 'landing_page',  label: 'Workspace landing page', icon: Layout,      category: 'Branding' },
  { key: 'white_label',   label: 'White-label branding',  icon: Palette,      category: 'Branding' },
  { key: 'api_access',    label: 'API access',            icon: Shield,       category: 'Developer' },
  { key: 'audit_logs',    label: 'Audit logs',            icon: Bell,         category: 'Developer' },
]

const INITIAL_PLANS = [
  {
    id: 'starter', name: 'Starter', price: 49, color: 'from-slate-500 to-slate-700',
    features: { properties: true, crm: true, contracts: false, analytics: false, ai_copilot: false, ai_voice: false, ai_insights: false, whatsapp: false, email_auto: false, custom_domain: false, landing_page: false, white_label: false, api_access: false, audit_logs: false },
    limits: { properties: 10, agents: 1, ai_credits: 0 },
  },
  {
    id: 'pro', name: 'Pro', price: 99, color: 'from-primary to-secondary',
    features: { properties: true, crm: true, contracts: true, analytics: true, ai_copilot: true, ai_voice: false, ai_insights: true, whatsapp: false, email_auto: true, custom_domain: true, landing_page: true, white_label: false, api_access: false, audit_logs: false },
    limits: { properties: 100, agents: 5, ai_credits: 5000 },
  },
  {
    id: 'business', name: 'Business', price: 249, color: 'from-violet-600 to-indigo-700',
    features: { properties: true, crm: true, contracts: true, analytics: true, ai_copilot: true, ai_voice: true, ai_insights: true, whatsapp: true, email_auto: true, custom_domain: true, landing_page: true, white_label: true, api_access: true, audit_logs: true },
    limits: { properties: 500, agents: 20, ai_credits: 25000 },
  },
  {
    id: 'enterprise', name: 'Enterprise', price: null, color: 'from-amber-500 to-orange-600',
    features: { properties: true, crm: true, contracts: true, analytics: true, ai_copilot: true, ai_voice: true, ai_insights: true, whatsapp: true, email_auto: true, custom_domain: true, landing_page: true, white_label: true, api_access: true, audit_logs: true },
    limits: { properties: -1, agents: -1, ai_credits: -1 },
  },
]

const CATEGORIES = [...new Set(FEATURE_MATRIX.map(f => f.category))]

function PlansTab() {
  const [plans, setPlans] = useState(INITIAL_PLANS)
  const [saving, setSaving] = useState(false)
  const [expandedCats, setExpandedCats] = useState(new Set(CATEGORIES))

  const toggleFeature = (planId, featureKey) => {
    setPlans(ps => ps.map(p => p.id === planId
      ? { ...p, features: { ...p.features, [featureKey]: !p.features[featureKey] } }
      : p
    ))
  }

  const updateLimit = (planId, limitKey, value) => {
    setPlans(ps => ps.map(p => p.id === planId
      ? { ...p, limits: { ...p.limits, [limitKey]: Number(value) } }
      : p
    ))
  }

  const updatePrice = (planId, value) => {
    setPlans(ps => ps.map(p => p.id === planId ? { ...p, price: value === '' ? null : Number(value) } : p))
  }

  const toggleCat = (cat) => {
    setExpandedCats(s => {
      const ns = new Set(s)
      ns.has(cat) ? ns.delete(cat) : ns.add(cat)
      return ns
    })
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    setSaving(false)
    toast.success('Plan configuration saved!')
  }

  return (
    <div>
      {/* Plan cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {plans.map(plan => (
          <div key={plan.id} className="bg-white rounded-card border border-bloki-border overflow-hidden">
            <div className={`h-2 bg-gradient-to-r ${plan.color}`} />
            <div className="p-4">
              <p className="text-[14px] font-bold text-bloki-text-primary mb-1">{plan.name}</p>
              <div className="flex items-baseline gap-1">
                {plan.price !== null ? (
                  <>
                    <span className="text-[22px] font-black text-bloki-text-primary">${plan.price}</span>
                    <span className="text-[11px] text-bloki-text-tertiary">/mo</span>
                  </>
                ) : (
                  <span className="text-[16px] font-bold text-bloki-text-primary">Custom</span>
                )}
              </div>
              <input
                type="number"
                className="bloki-input w-full text-[12px] mt-2 py-1.5"
                placeholder="Price"
                value={plan.price ?? ''}
                onChange={e => updatePrice(plan.id, e.target.value)}
              />
              <div className="mt-3 space-y-1.5 text-[11px] text-bloki-text-tertiary">
                {[
                  { key: 'properties', label: 'Properties' },
                  { key: 'agents',     label: 'Agents' },
                  { key: 'ai_credits', label: 'AI credits' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className="flex-1">{label}</span>
                    <input
                      type="number"
                      className="w-20 px-2 py-1 rounded-lg border border-bloki-border text-[11px] text-center bg-bloki-bg"
                      value={plan.limits[key] === -1 ? '' : plan.limits[key]}
                      placeholder="∞"
                      onChange={e => updateLimit(plan.id, key, e.target.value === '' ? -1 : e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Feature matrix */}
      <div className="bg-white rounded-card border border-bloki-border overflow-hidden mb-6">
        <div className="px-6 py-4 border-b border-bloki-border">
          <h3 className="text-[15px] font-semibold text-bloki-text-primary">Feature Matrix</h3>
          <p className="text-[13px] text-bloki-text-secondary mt-0.5">Toggle which features are available per plan</p>
        </div>

        {/* Header row */}
        <div className="flex items-center px-6 py-3 bg-bloki-bg border-b border-bloki-border sticky top-0 z-10">
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">Feature</p>
          </div>
          {plans.map(plan => (
            <div key={plan.id} className="w-24 text-center flex-shrink-0">
              <p className="text-[12px] font-bold text-bloki-text-primary">{plan.name}</p>
              <p className="text-[10px] text-bloki-text-tertiary">
                {plan.price !== null ? `$${plan.price}/mo` : 'Custom'}
              </p>
            </div>
          ))}
        </div>

        {/* Categories */}
        {CATEGORIES.map(cat => (
          <div key={cat}>
            <button
              onClick={() => toggleCat(cat)}
              className="w-full flex items-center gap-3 px-6 py-3 bg-bloki-bg/50 hover:bg-bloki-bg transition-colors border-b border-bloki-border"
            >
              <span className="text-[11px] font-bold text-bloki-text-tertiary uppercase tracking-wider flex-1 text-left">{cat}</span>
              {expandedCats.has(cat) ? <ChevronUp size={13} className="text-bloki-text-tertiary" /> : <ChevronDown size={13} className="text-bloki-text-tertiary" />}
            </button>

            <AnimatePresence>
              {expandedCats.has(cat) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  {FEATURE_MATRIX.filter(f => f.category === cat).map(feature => (
                    <div key={feature.key} className="flex items-center px-6 py-3 border-b border-bloki-border last:border-0 hover:bg-bloki-bg/30 transition-colors">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <feature.icon size={14} className="text-bloki-text-tertiary flex-shrink-0" />
                        <span className="text-[13px] text-bloki-text-secondary">{feature.label}</span>
                      </div>
                      {plans.map(plan => (
                        <div key={plan.id} className="w-24 flex justify-center flex-shrink-0">
                          <button
                            onClick={() => toggleFeature(plan.id, feature.key)}
                            className={cn(
                              'w-7 h-7 rounded-xl flex items-center justify-center transition-all',
                              plan.features[feature.key]
                                ? 'bg-emerald-500 text-white shadow-sm hover:bg-emerald-600'
                                : 'bg-bloki-bg border border-bloki-border text-bloki-text-tertiary hover:bg-bloki-border'
                            )}
                          >
                            {plan.features[feature.key]
                              ? <Check size={12} />
                              : <X size={12} />
                            }
                          </button>
                        </div>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-3">
        <button onClick={() => toast('Changes discarded')} className="px-4 py-2.5 rounded-xl text-[13px] font-medium text-bloki-text-secondary border border-bloki-border hover:bg-bloki-bg transition-colors">
          Discard
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60"
        >
          {saving ? (
            <>
              <motion.span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
              Saving...
            </>
          ) : (
            <><Save size={14} /> Save plan config</>
          )}
        </button>
      </div>
    </div>
  )
}

// ─── Main PlatformPage ────────────────────────────────────────────────────────
const TABS = [
  { id: 'branding', icon: Palette,  label: 'Platform Branding' },
  { id: 'landing',  icon: Layout,   label: 'Landing Page' },
  { id: 'plans',    icon: Package,  label: 'Plans & Features' },
]

export default function PlatformPage() {
  const [activeTab, setActiveTab] = useState('branding')

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
            <Crown size={14} className="text-white" />
          </div>
          <h1 className="text-[20px] lg:text-h3 font-heading font-bold text-bloki-text-primary">Platform Management</h1>
        </div>
        <p className="text-bloki-text-secondary text-[13px] ml-11">Super admin controls — branding, landing page, and plan configuration</p>
      </div>

      {/* Role badge */}
      <div className="flex items-center gap-2 mb-6 p-3.5 rounded-2xl bg-amber-50 border border-amber-100">
        <Shield size={14} className="text-amber-600 flex-shrink-0" />
        <p className="text-[12px] text-amber-700 font-medium">
          You are accessing super admin controls. Changes here affect all workspaces and the public-facing platform.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-bloki-bg rounded-2xl border border-bloki-border mb-6 w-fit">
        {TABS.map(tab => {
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-all',
                active ? 'bg-white shadow-soft text-bloki-text-primary' : 'text-bloki-text-tertiary hover:text-bloki-text-secondary'
              )}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'branding' && <BrandingTab />}
          {activeTab === 'landing'  && <LandingTab />}
          {activeTab === 'plans'    && <PlansTab />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
