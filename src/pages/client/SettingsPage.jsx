import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2, Users, Sparkles, Phone, Bell, Shield, CreditCard,
  Upload, X, Plus, Trash2, Check, ChevronRight, Copy, Eye, EyeOff,
  Crown, UserCheck, User, Lock, Smartphone, QrCode, LogOut,
  Globe, Clock, DollarSign, MessageSquare, Mail, Zap, AlertCircle,
  Download, ExternalLink, MoreHorizontal, CheckCircle2, Bot,
  Mic, FileText, Home, TrendingUp, Calendar, FolderOpen,
  UserCircle, Palette, Type, Layout, Layers, Edit3, Monitor,
  Sliders, Star, Image, ChevronDown
} from 'lucide-react'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { cn } from '@/lib/utils'

// ─── Tabs config ────────────────────────────────────────────────────────────
const TABS = [
  { id: 'profile',       icon: UserCircle,  label: 'My Profile' },
  { id: 'workspace',     icon: Building2,   label: 'Workspace' },
  { id: 'team',          icon: Users,       label: 'Team & Roles' },
  { id: 'ai',            icon: Sparkles,    label: 'AI Agent' },
  { id: 'phone',         icon: Phone,       label: 'Phone & WhatsApp' },
  { id: 'notifications', icon: Bell,        label: 'Notifications' },
  { id: 'security',      icon: Shield,      label: 'Security' },
  { id: 'billing',       icon: CreditCard,  label: 'Billing' },
]

const ROLE_META = {
  owner:  { label: 'Owner',  color: 'text-primary bg-primary-50',   icon: Crown },
  admin:  { label: 'Admin',  color: 'text-violet-600 bg-violet-50',  icon: UserCheck },
  agent:  { label: 'Agent',  color: 'text-blue-600 bg-blue-50',      icon: User },
  viewer: { label: 'Viewer', color: 'text-bloki-text-tertiary bg-bloki-bg', icon: Eye },
}

// ─── Shared sub-components ──────────────────────────────────────────────────
function SectionCard({ title, subtitle, children, action }) {
  return (
    <div className="bloki-card p-6 mb-5">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-[15px] font-semibold text-bloki-text-primary">{title}</h3>
          {subtitle && <p className="text-[13px] text-bloki-text-secondary mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  )
}

function Toggle({ value, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1 min-w-0 mr-4">
        <p className="text-[13px] font-medium text-bloki-text-primary">{label}</p>
        {description && <p className="text-[12px] text-bloki-text-tertiary mt-0.5">{description}</p>}
      </div>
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
    </div>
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

// ─── Profile tab ────────────────────────────────────────────────────────────
const TIMEZONES = [
  'America/Mexico_City', 'America/Monterrey', 'America/New_York',
  'America/Los_Angeles', 'Europe/Madrid', 'Europe/London',
]
function ProfileTab() {
  const { user } = useAuthStore()
  const [form, setForm] = useState({
    name: user?.name || 'Alejandro Reyes',
    email: user?.email || 'alejandro@bloki.mx',
    phone: '+52 55 1234 5678',
    timezone: 'America/Mexico_City',
    bio: 'Real estate professional with 8+ years of experience in luxury residential and commercial properties.',
  })
  const [photo, setPhoto] = useState(null)
  const [saving, setSaving] = useState(false)
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' })
  const [showPw, setShowPw] = useState({ current: false, next: false })
  const photoRef = useRef(null)
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    toast.success('Profile updated!')
  }

  const handlePasswordChange = () => {
    if (!pwForm.current) { toast.error('Enter your current password'); return }
    if (pwForm.next.length < 8) { toast.error('New password must be at least 8 characters'); return }
    if (pwForm.next !== pwForm.confirm) { toast.error('Passwords do not match'); return }
    setPwForm({ current: '', next: '', confirm: '' })
    toast.success('Password changed successfully!')
  }

  return (
    <div>
      {/* Avatar */}
      <SectionCard title="Profile Photo" subtitle="Your photo is visible to teammates and clients">
        <div className="flex items-center gap-6">
          <div className="relative flex-shrink-0">
            {photo ? (
              <img src={photo.url} alt="avatar" className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-card" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center shadow-card border-4 border-white">
                <span className="text-white text-[28px] font-bold">
                  {(form.name || 'U').charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <button
              onClick={() => photoRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary border-2 border-white flex items-center justify-center shadow-soft hover:bg-primary/90 transition-colors"
            >
              <Edit3 size={11} className="text-white" />
            </button>
          </div>
          <div>
            <p className="text-[14px] font-semibold text-bloki-text-primary mb-1">{form.name}</p>
            <p className="text-[12px] text-bloki-text-tertiary mb-3">{form.email}</p>
            <div className="flex gap-2">
              <button
                onClick={() => photoRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-bloki-border text-[12px] font-medium text-bloki-text-secondary hover:bg-bloki-bg transition-colors"
              >
                <Upload size={12} /> Upload photo
              </button>
              {photo && (
                <button
                  onClick={() => setPhoto(null)}
                  className="px-3 py-1.5 rounded-xl text-[12px] font-medium text-red-500 hover:bg-red-50 transition-colors"
                >
                  Remove
                </button>
              )}
            </div>
            <p className="text-[11px] text-bloki-text-tertiary mt-2">JPG, PNG · max 5 MB · recommended 400×400</p>
          </div>
        </div>
        <input
          ref={photoRef} type="file" accept="image/*" className="hidden"
          onChange={e => {
            const f = e.target.files?.[0]
            if (f) setPhoto({ url: URL.createObjectURL(f), name: f.name })
          }}
        />
      </SectionCard>

      {/* Personal info */}
      <SectionCard title="Personal Information" subtitle="Your personal details used across the platform">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldGroup label="Full name">
            <input className="bloki-input w-full" value={form.name} onChange={e => upd('name', e.target.value)} />
          </FieldGroup>
          <FieldGroup label="Email address">
            <input className="bloki-input w-full" type="email" value={form.email} onChange={e => upd('email', e.target.value)} />
          </FieldGroup>
          <FieldGroup label="Phone number">
            <input className="bloki-input w-full" type="tel" value={form.phone} onChange={e => upd('phone', e.target.value)} />
          </FieldGroup>
          <FieldGroup label="Timezone">
            <select className="bloki-input w-full" value={form.timezone} onChange={e => upd('timezone', e.target.value)}>
              {TIMEZONES.map(tz => <option key={tz} value={tz}>{tz.replace('_', ' ')}</option>)}
            </select>
          </FieldGroup>
          <div className="sm:col-span-2">
            <FieldGroup label="Bio">
              <textarea
                className="bloki-input w-full resize-none" rows={3}
                value={form.bio} onChange={e => upd('bio', e.target.value)}
                placeholder="Tell your team a bit about yourself..."
              />
            </FieldGroup>
          </div>
        </div>
      </SectionCard>

      {/* Role & Plan */}
      <SectionCard title="Role & Access" subtitle="Your current role and plan within this workspace">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-primary-50 border border-primary-100">
            <div className="flex items-center gap-2 mb-2">
              <Crown size={14} className="text-primary" />
              <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">Role</span>
            </div>
            <p className="text-[16px] font-bold text-bloki-text-primary capitalize">{user?.role || 'Owner'}</p>
            <p className="text-[11px] text-bloki-text-tertiary mt-0.5">Full workspace access</p>
          </div>
          <div className="p-4 rounded-2xl bg-secondary-50 border border-secondary-100">
            <div className="flex items-center gap-2 mb-2">
              <Star size={14} className="text-secondary" />
              <span className="text-[11px] font-semibold text-secondary uppercase tracking-wider">Plan</span>
            </div>
            <p className="text-[16px] font-bold text-bloki-text-primary">{user?.plan || 'Pro'} Plan</p>
            <p className="text-[11px] text-bloki-text-tertiary mt-0.5">Active subscription</p>
          </div>
        </div>
      </SectionCard>

      {/* Change password */}
      <SectionCard title="Change Password" subtitle="Update your login password">
        <div className="space-y-3 max-w-sm">
          {[
            { key: 'current', label: 'Current password', show: 'current' },
            { key: 'next',    label: 'New password',     show: 'next' },
            { key: 'confirm', label: 'Confirm new password', show: null },
          ].map(({ key, label, show }) => (
            <FieldGroup key={key} label={label}>
              <div className="relative">
                <input
                  className="bloki-input w-full pr-10"
                  type={show && showPw[show] ? 'text' : 'password'}
                  value={pwForm[key]}
                  onChange={e => setPwForm(f => ({ ...f, [key]: e.target.value }))}
                  placeholder="••••••••"
                />
                {show && (
                  <button
                    type="button"
                    onClick={() => setShowPw(s => ({ ...s, [show]: !s[show] }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-bloki-text-tertiary hover:text-bloki-text-secondary"
                  >
                    {showPw[show] ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                )}
              </div>
            </FieldGroup>
          ))}
          <Button variant="secondary" size="sm" onClick={handlePasswordChange}>Update password</Button>
        </div>
      </SectionCard>

      <div className="flex justify-end gap-3">
        <Button variant="ghost" size="sm">Discard</Button>
        <Button variant="primary" size="sm" loading={saving} onClick={handleSave}>Save Profile</Button>
      </div>
    </div>
  )
}

// ─── Workspace tab ──────────────────────────────────────────────────────────
function WorkspaceTab() {
  const { user } = useAuthStore()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: user?.workspace || 'Inmobiliaria Bloki',
    tagline: 'Tu agencia inmobiliaria de confianza',
    timezone: 'America/Mexico_City',
    language: 'es',
    currency: 'MXN',
    website: 'https://bloki.mx',
  })
  const [logo, setLogo] = useState(null)
  const [favicon, setFavicon] = useState(null)
  const logoRef = useRef(null)
  const faviconRef = useRef(null)

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    toast.success('Workspace settings saved!')
  }

  const handleFile = (e, setter) => {
    const file = e.target.files?.[0]
    if (!file) return
    setter({ file, url: URL.createObjectURL(file), name: file.name, size: (file.size / 1024).toFixed(0) + ' KB' })
  }

  return (
    <div>
      {/* Logo & Brand */}
      <SectionCard title="Brand Identity" subtitle="Logo and favicon used across your workspace and landing page">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Logo */}
          <div>
            <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Workspace Logo</p>
            {logo ? (
              <div className="flex items-center gap-3 p-3 rounded-xl border border-bloki-border bg-bloki-bg">
                <img src={logo.url} alt="logo" className="w-12 h-12 object-contain rounded-lg bg-white p-1 border border-bloki-border" />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-bloki-text-primary truncate">{logo.name}</p>
                  <p className="text-[11px] text-bloki-text-tertiary">{logo.size}</p>
                </div>
                <button onClick={() => setLogo(null)} className="text-bloki-text-tertiary hover:text-red-500 transition-colors"><X size={14} /></button>
              </div>
            ) : (
              <button onClick={() => logoRef.current?.click()} className="w-full border-2 border-dashed border-bloki-border rounded-xl p-6 flex flex-col items-center gap-2 hover:border-primary-300 hover:bg-primary-50/30 transition-all">
                <Upload size={20} className="text-bloki-text-tertiary" />
                <span className="text-[12px] text-bloki-text-secondary">Upload logo</span>
                <span className="text-[11px] text-bloki-text-tertiary">PNG, SVG · max 2 MB</span>
              </button>
            )}
            <input ref={logoRef} type="file" accept="image/*" className="hidden" onChange={e => handleFile(e, setLogo)} />
          </div>
          {/* Favicon */}
          <div>
            <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Favicon</p>
            {favicon ? (
              <div className="flex items-center gap-3 p-3 rounded-xl border border-bloki-border bg-bloki-bg">
                <img src={favicon.url} alt="favicon" className="w-12 h-12 object-contain rounded-lg bg-white p-1 border border-bloki-border" />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-bloki-text-primary truncate">{favicon.name}</p>
                  <p className="text-[11px] text-bloki-text-tertiary">{favicon.size}</p>
                </div>
                <button onClick={() => setFavicon(null)} className="text-bloki-text-tertiary hover:text-red-500 transition-colors"><X size={14} /></button>
              </div>
            ) : (
              <button onClick={() => faviconRef.current?.click()} className="w-full border-2 border-dashed border-bloki-border rounded-xl p-6 flex flex-col items-center gap-2 hover:border-primary-300 hover:bg-primary-50/30 transition-all">
                <Upload size={20} className="text-bloki-text-tertiary" />
                <span className="text-[12px] text-bloki-text-secondary">Upload favicon</span>
                <span className="text-[11px] text-bloki-text-tertiary">ICO, PNG · 32×32 px</span>
              </button>
            )}
            <input ref={faviconRef} type="file" accept="image/*" className="hidden" onChange={e => handleFile(e, setFavicon)} />
          </div>
        </div>
      </SectionCard>

      {/* General */}
      <SectionCard title="General Information" subtitle="Basic details about your workspace">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldGroup label="Workspace Name">
            <input className="bloki-input w-full" value={form.name} onChange={e => upd('name', e.target.value)} />
          </FieldGroup>
          <FieldGroup label="Tagline">
            <input className="bloki-input w-full" value={form.tagline} onChange={e => upd('tagline', e.target.value)} />
          </FieldGroup>
          <FieldGroup label="Website">
            <input className="bloki-input w-full" value={form.website} onChange={e => upd('website', e.target.value)} />
          </FieldGroup>
          <FieldGroup label="Timezone">
            <select className="bloki-input w-full" value={form.timezone} onChange={e => upd('timezone', e.target.value)}>
              <option value="America/Mexico_City">America/Mexico City (GMT-6)</option>
              <option value="America/Monterrey">America/Monterrey (GMT-6)</option>
              <option value="America/New_York">America/New York (GMT-5)</option>
              <option value="America/Los_Angeles">America/Los Angeles (GMT-8)</option>
              <option value="Europe/Madrid">Europe/Madrid (GMT+1)</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Language">
            <select className="bloki-input w-full" value={form.language} onChange={e => upd('language', e.target.value)}>
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="pt">Português</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Currency">
            <select className="bloki-input w-full" value={form.currency} onChange={e => upd('currency', e.target.value)}>
              <option value="MXN">MXN — Mexican Peso</option>
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="COP">COP — Colombian Peso</option>
            </select>
          </FieldGroup>
        </div>
      </SectionCard>

      {/* Branding Colors */}
      <SectionCard
        title="Brand Colors"
        subtitle="Customize your workspace color scheme and visual identity"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { key: 'primaryColor',   label: 'Primary color',   defaultVal: '#6C5CE7', hint: 'Buttons, highlights, CTAs' },
            { key: 'secondaryColor', label: 'Secondary color',  defaultVal: '#A29BFE', hint: 'Accents, badges, tags' },
            { key: 'accentColor',    label: 'Accent color',     defaultVal: '#00B894', hint: 'Success states, confirmations' },
          ].map(({ key, label, defaultVal, hint }) => (
            <div key={key}>
              <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">{label}</p>
              <div className="flex items-center gap-3 p-3 rounded-xl border border-bloki-border bg-bloki-bg">
                <div className="relative">
                  <div
                    className="w-9 h-9 rounded-lg border border-bloki-border cursor-pointer shadow-sm"
                    style={{ background: form[key] || defaultVal }}
                    onClick={() => {}}
                  />
                  <input
                    type="color"
                    defaultValue={defaultVal}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    onChange={e => upd(key, e.target.value)}
                  />
                </div>
                <div>
                  <p className="text-[13px] font-mono font-medium text-bloki-text-primary">{form[key] || defaultVal}</p>
                  <p className="text-[10px] text-bloki-text-tertiary">{hint}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Typography */}
      <SectionCard
        title="Typography"
        subtitle="Font family used across your workspace interface and landing page"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldGroup label="Heading font">
            <select className="bloki-input w-full" defaultValue="Plus Jakarta Sans">
              {['Plus Jakarta Sans', 'Inter', 'Poppins', 'DM Sans', 'Sora', 'Nunito', 'Outfit'].map(f => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </FieldGroup>
          <FieldGroup label="Body font">
            <select className="bloki-input w-full" defaultValue="Inter">
              {['Inter', 'Plus Jakarta Sans', 'DM Sans', 'Lato', 'Open Sans', 'Roboto'].map(f => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </FieldGroup>
        </div>
        <div className="mt-4 p-4 rounded-2xl bg-bloki-bg border border-bloki-border">
          <p className="text-[11px] text-bloki-text-tertiary mb-2 uppercase tracking-wider font-semibold">Preview</p>
          <p className="text-[20px] font-bold text-bloki-text-primary leading-tight mb-1">Premium Properties in Polanco</p>
          <p className="text-[13px] text-bloki-text-secondary">Discover the finest real estate in Mexico City's most exclusive neighborhood.</p>
        </div>
      </SectionCard>

      {/* Landing Page */}
      <SectionCard
        title="Workspace Landing Page"
        subtitle="Your public-facing page that clients see when you share your workspace link"
        action={
          <div className="flex gap-2">
            <button
              onClick={() => toast('Opening landing page preview...')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-bloki-border text-[12px] font-medium text-bloki-text-secondary hover:bg-bloki-bg transition-colors"
            >
              <Eye size={12} /> Preview
            </button>
            <button
              onClick={() => toast('Opening landing page editor...')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-white text-[12px] font-medium hover:bg-primary/90 transition-colors"
            >
              <Edit3 size={12} /> Edit page
            </button>
          </div>
        }
      >
        {/* Theme selector */}
        <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Choose theme</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          {[
            { id: 'modern',   label: 'Modern',   preview: 'from-violet-500 to-purple-600' },
            { id: 'classic',  label: 'Classic',  preview: 'from-slate-700 to-slate-900' },
            { id: 'light',    label: 'Light',    preview: 'from-gray-100 to-white' },
            { id: 'luxury',   label: 'Luxury',   preview: 'from-amber-600 to-yellow-800' },
          ].map(({ id, label, preview }) => {
            const isActive = (form.theme || 'modern') === id
            return (
              <button
                key={id}
                onClick={() => upd('theme', id)}
                className={cn('rounded-2xl overflow-hidden border-2 transition-all', isActive ? 'border-primary shadow-glow-primary' : 'border-transparent hover:border-bloki-border')}
              >
                <div className={`h-20 bg-gradient-to-br ${preview}`} />
                <div className="p-2 bg-white">
                  <p className="text-[12px] font-medium text-bloki-text-primary">{label}</p>
                  {isActive && <p className="text-[10px] text-primary font-semibold">Active</p>}
                </div>
              </button>
            )
          })}
        </div>

        {/* Component toggles */}
        <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Page sections</p>
        <div className="space-y-1">
          {[
            { key: 'sec_hero',        label: 'Hero banner',          desc: 'Main headline and call-to-action', locked: false },
            { key: 'sec_listings',    label: 'Featured listings',     desc: 'Showcase your top properties',    locked: false },
            { key: 'sec_about',       label: 'About us',             desc: 'Company story and values',         locked: false },
            { key: 'sec_team',        label: 'Team section',         desc: 'Agent profiles and contacts',      locked: false },
            { key: 'sec_testimonials',label: 'Testimonials',         desc: 'Client reviews and ratings',      locked: true },
            { key: 'sec_contact',     label: 'Contact form',         desc: 'Lead capture and inquiries',       locked: false },
          ].map(({ key, label, desc, locked }) => (
            <div key={key} className={cn('flex items-center justify-between py-2.5 px-3 rounded-xl', locked ? 'opacity-50' : 'hover:bg-bloki-bg transition-colors')}>
              <div className="flex items-center gap-3">
                <Layout size={14} className="text-bloki-text-tertiary flex-shrink-0" />
                <div>
                  <p className="text-[13px] font-medium text-bloki-text-primary flex items-center gap-2">
                    {label}
                    {locked && <span className="text-[9px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full uppercase tracking-wider">Pro+</span>}
                  </p>
                  <p className="text-[11px] text-bloki-text-tertiary">{desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!locked && (
                  <button
                    onClick={() => toast(`Edit ${label} component`)}
                    className="text-[11px] text-primary font-medium hover:underline"
                  >
                    Edit
                  </button>
                )}
                <Toggle
                  value={!locked && (form[key] !== false)}
                  onChange={v => !locked && upd(key, v)}
                  label=""
                />
              </div>
            </div>
          ))}
        </div>

        {/* Custom domain */}
        <div className="mt-5 pt-5 border-t border-bloki-border">
          <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Custom domain</p>
          <div className="flex items-center gap-3">
            <input
              className="bloki-input flex-1 text-[13px]"
              placeholder="yourdomain.com"
              defaultValue={form.customDomain || ''}
              onChange={e => upd('customDomain', e.target.value)}
            />
            <button
              onClick={() => toast('Domain verification email sent!')}
              className="px-4 py-2.5 rounded-xl bg-primary text-white text-[13px] font-medium hover:bg-primary/90 transition-colors flex-shrink-0"
            >
              Verify
            </button>
          </div>
          <p className="text-[11px] text-bloki-text-tertiary mt-2">
            Point your domain's CNAME to <code className="font-mono bg-bloki-bg px-1.5 py-0.5 rounded-md">cname.bloki.app</code> then verify here.
          </p>
        </div>
      </SectionCard>

      <div className="flex justify-end gap-3">
        <Button variant="ghost" size="sm" onClick={() => toast('No changes saved', { icon: '↩️' })}>Discard</Button>
        <Button variant="primary" size="sm" loading={saving} onClick={handleSave}>Save Changes</Button>
      </div>
    </div>
  )
}

// ─── Team & Roles tab ────────────────────────────────────────────────────────
const INITIAL_MEMBERS = [
  { id: 'm1', name: 'Alejandro Reyes', email: 'alejandro@bloki.mx', role: 'owner',  status: 'active', joined: 'Jan 2024' },
  { id: 'm2', name: 'Sofía Villanueva', email: 'sofia@bloki.mx',    role: 'admin',  status: 'active', joined: 'Mar 2024' },
  { id: 'm3', name: 'Rodrigo Castro',  email: 'rodrigo@bloki.mx',   role: 'agent',  status: 'active', joined: 'Jun 2024' },
  { id: 'm4', name: 'María López',     email: 'maria@bloki.mx',     role: 'agent',  status: 'active', joined: 'Sep 2024' },
  { id: 'm5', name: 'Carlos Méndez',   email: 'carlos@bloki.mx',    role: 'viewer', status: 'pending', joined: 'Dec 2024' },
]

const PERMISSIONS = [
  { key: 'view_pipeline',   label: 'View CRM Pipeline',      owner: true,  admin: true,  agent: true,  viewer: true },
  { key: 'edit_deals',      label: 'Edit Deals',             owner: true,  admin: true,  agent: true,  viewer: false },
  { key: 'delete_deals',    label: 'Delete Deals',           owner: true,  admin: true,  agent: false, viewer: false },
  { key: 'view_analytics',  label: 'View Analytics',         owner: true,  admin: true,  agent: true,  viewer: true },
  { key: 'manage_props',    label: 'Manage Properties',      owner: true,  admin: true,  agent: true,  viewer: false },
  { key: 'manage_contracts',label: 'Manage Contracts',       owner: true,  admin: true,  agent: false, viewer: false },
  { key: 'invite_members',  label: 'Invite Members',         owner: true,  admin: true,  agent: false, viewer: false },
  { key: 'manage_billing',  label: 'Manage Billing',         owner: true,  admin: false, agent: false, viewer: false },
  { key: 'admin_settings',  label: 'Admin Settings',         owner: true,  admin: false, agent: false, viewer: false },
]

function TeamTab() {
  const [members, setMembers] = useState(INITIAL_MEMBERS)
  const [showInvite, setShowInvite] = useState(false)
  const [showPerms, setShowPerms] = useState(false)
  const [inviteForm, setInviteForm] = useState({ email: '', role: 'agent' })

  const handleInvite = () => {
    if (!inviteForm.email) { toast.error('Email is required'); return }
    const newMember = {
      id: 'm' + Date.now(), name: inviteForm.email.split('@')[0],
      email: inviteForm.email, role: inviteForm.role,
      status: 'pending', joined: 'Just now'
    }
    setMembers(m => [...m, newMember])
    toast.success(`Invitation sent to ${inviteForm.email}`)
    setInviteForm({ email: '', role: 'agent' })
    setShowInvite(false)
  }

  const handleRoleChange = (id, role) => {
    setMembers(m => m.map(mem => mem.id === id ? { ...mem, role } : mem))
    toast.success('Role updated')
  }

  const handleRemove = (id) => {
    setMembers(m => m.filter(mem => mem.id !== id))
    toast.success('Member removed')
  }

  return (
    <div>
      <SectionCard
        title="Team Members"
        subtitle={`${members.length} members · ${members.filter(m => m.status === 'pending').length} pending`}
        action={
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" icon={Shield} onClick={() => setShowPerms(true)}>Permissions</Button>
            <Button variant="primary" size="sm" icon={Plus} onClick={() => setShowInvite(true)}>Invite</Button>
          </div>
        }
      >
        <div className="space-y-1">
          {members.map((member, i) => {
            const role = ROLE_META[member.role]
            const RoleIcon = role.icon
            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-bloki-bg transition-colors group"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center flex-shrink-0 text-[13px] font-semibold text-primary">
                  {member.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-medium text-bloki-text-primary">{member.name}</p>
                    {member.status === 'pending' && (
                      <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-amber-50 text-amber-600">Pending</span>
                    )}
                  </div>
                  <p className="text-[11px] text-bloki-text-tertiary">{member.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={member.role}
                    onChange={e => handleRoleChange(member.id, e.target.value)}
                    disabled={member.role === 'owner'}
                    className={cn('text-[12px] font-semibold px-2.5 py-1 rounded-lg border-0 outline-none cursor-pointer appearance-none', role.color, member.role === 'owner' ? 'opacity-70 cursor-default' : '')}
                  >
                    {Object.entries(ROLE_META).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                  {member.role !== 'owner' && (
                    <button onClick={() => handleRemove(member.id)} className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:text-red-500 hover:bg-red-50 transition-all">
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </SectionCard>

      {/* Invite Modal */}
      <Modal open={showInvite} onClose={() => setShowInvite(false)} title="Invite Team Member" subtitle="Send an invitation to join your workspace"
        footer={<div className="flex justify-between"><Button variant="ghost" size="sm" onClick={() => setShowInvite(false)}>Cancel</Button><Button variant="primary" size="sm" onClick={handleInvite}>Send Invitation</Button></div>}
      >
        <div className="space-y-4">
          <FieldGroup label="Email Address">
            <input className="bloki-input w-full" type="email" placeholder="colleague@company.com" value={inviteForm.email} onChange={e => setInviteForm(f => ({ ...f, email: e.target.value }))} />
          </FieldGroup>
          <FieldGroup label="Role">
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(ROLE_META).filter(([k]) => k !== 'owner').map(([k, v]) => {
                const Icon = v.icon
                return (
                  <button key={k} onClick={() => setInviteForm(f => ({ ...f, role: k }))}
                    className={cn('flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all', inviteForm.role === k ? 'border-primary bg-primary-50' : 'border-bloki-border hover:border-primary-200')}>
                    <Icon size={14} className={inviteForm.role === k ? 'text-primary' : 'text-bloki-text-tertiary'} />
                    <span className={cn('text-[13px] font-medium', inviteForm.role === k ? 'text-primary' : 'text-bloki-text-secondary')}>{v.label}</span>
                  </button>
                )
              })}
            </div>
          </FieldGroup>
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 flex gap-2">
            <AlertCircle size={14} className="text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-[12px] text-amber-700">The invited person will receive an email to create or link their account.</p>
          </div>
        </div>
      </Modal>

      {/* Permissions Modal */}
      <Modal open={showPerms} onClose={() => setShowPerms(false)} title="Role Permissions" subtitle="What each role can do in your workspace"
        footer={<Button variant="primary" size="sm" onClick={() => setShowPerms(false)}>Got it</Button>}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr>
                <th className="text-left py-2 pr-4 text-bloki-text-tertiary font-medium">Permission</th>
                {Object.values(ROLE_META).map(r => (
                  <th key={r.label} className="text-center py-2 px-3 text-bloki-text-tertiary font-medium">{r.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map(p => (
                <tr key={p.key} className="border-t border-bloki-border">
                  <td className="py-2.5 pr-4 text-bloki-text-secondary font-medium">{p.label}</td>
                  {['owner','admin','agent','viewer'].map(role => (
                    <td key={role} className="text-center py-2.5 px-3">
                      {p[role] ? <Check size={13} className="inline text-emerald-500" /> : <X size={13} className="inline text-bloki-text-tertiary opacity-30" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>
    </div>
  )
}

// ─── AI Agent tab ────────────────────────────────────────────────────────────
const PERSONALITIES = [
  { id: 'professional', label: 'Professional', desc: 'Formal, data-driven, concise' },
  { id: 'friendly',     label: 'Friendly',     desc: 'Warm, approachable, encouraging' },
  { id: 'expert',       label: 'Expert',       desc: 'Deep knowledge, detailed answers' },
  { id: 'concise',      label: 'Concise',      desc: 'Short answers, action-oriented' },
]

const FOCUS_AREAS = ['Lead Qualification', 'Property Recommendations', 'Contract Analysis', 'Market Insights', 'Client Follow-up', 'Price Negotiation', 'Document Summarization', 'Appointment Scheduling']

const ELEVENLABS_VOICES = [
  { id: 'rachel',  name: 'Rachel',  desc: 'Calm · English',        preview: '🔊' },
  { id: 'domi',    name: 'Domi',    desc: 'Strong · English',      preview: '🔊' },
  { id: 'bella',   name: 'Bella',   desc: 'Soft · English',        preview: '🔊' },
  { id: 'antonio', name: 'Antonio', desc: 'Professional · Spanish', preview: '🔊' },
  { id: 'elli',    name: 'Elli',    desc: 'Energetic · English',   preview: '🔊' },
  { id: 'custom',  name: 'Custom Clone', desc: 'Your voice',       preview: '🎤' },
]

// Property knowledge base mock data
const PROPERTY_KNOWLEDGE = [
  { id: 'p1', name: 'Penthouse 42A — Polanco',        type: 'Penthouse', status: 'Active',  price: '$4.2M MXN' },
  { id: 'p2', name: 'Villa Los Pinos — Lomas',         type: 'House',     status: 'Active',  price: '$8.5M MXN' },
  { id: 'p3', name: 'Studio Reforma 222',              type: 'Studio',    status: 'Rented',  price: '$28K MXN/mo' },
  { id: 'p4', name: 'Torre Ángel PH-3',               type: 'Penthouse', status: 'Pending', price: '$6.1M MXN' },
  { id: 'p5', name: 'Departamento Santa Fe 8B',        type: 'Apartment', status: 'Active',  price: '$3.2M MXN' },
  { id: 'p6', name: 'Casa Colonial — Coyoacán',        type: 'House',     status: 'Active',  price: '$5.6M MXN' },
]

const DOCS_LIBRARY = [
  { id: 'd1', name: 'Catálogo Polanco 2026.pdf',       size: '2.4 MB', type: 'pdf' },
  { id: 'd2', name: 'Guía de precios CDMX Q1.xlsx',   size: '1.1 MB', type: 'xlsx' },
  { id: 'd3', name: 'Política de comisiones.docx',    size: '340 KB', type: 'docx' },
  { id: 'd4', name: 'Contratos tipo 2026.pdf',         size: '880 KB', type: 'pdf' },
  { id: 'd5', name: 'FAQ clientes inmobiliarios.pdf',  size: '512 KB', type: 'pdf' },
]

function AITab() {
  const { openAICopilotWith } = useUIStore()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: 'Bloki AI',
    personality: 'professional',
    language: 'es',
    responseStyle: 'balanced',
    autoSuggest: true,
    learnFromConversations: true,
    proactiveInsights: true,
    focusAreas: ['Lead Qualification', 'Property Recommendations', 'Market Insights'],
    customInstructions: 'Eres el asistente de IA de nuestra agencia inmobiliaria en CDMX. Especializada en propiedades de lujo y gama media en Polanco, Condesa y Santa Fe.\n\nEsta es la instrucción principal que define tu comportamiento base. Adicionalmente, accederás a la base de datos de propiedades y documentos cargados para enriquecer tus respuestas con información actualizada y específica.',
    selectedVoice: 'antonio',
    voiceEnabled: true,
  })
  const [kbDocs, setKbDocs] = useState([DOCS_LIBRARY[0], DOCS_LIBRARY[4]])
  const [showDocsModal, setShowDocsModal] = useState(false)
  const [trainingAudio, setTrainingAudio] = useState(null)
  const [cloning, setCloning] = useState(false)
  const [cloned, setCloned] = useState(false)
  const localFileRef = useRef(null)
  const audioFileRef = useRef(null)

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const toggleFocus = (area) => {
    setForm(f => ({
      ...f,
      focusAreas: f.focusAreas.includes(area) ? f.focusAreas.filter(a => a !== area) : [...f.focusAreas, area]
    }))
  }

  const handleLocalFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const newDoc = { id: 'u' + Date.now(), name: file.name, size: (file.size / 1024).toFixed(0) + ' KB', type: file.name.split('.').pop() }
    setKbDocs(d => [...d, newDoc])
    toast.success(`"${file.name}" added to knowledge base`)
  }

  const handleAudioUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setTrainingAudio({ name: file.name, size: (file.size / 1024).toFixed(0) + ' KB' })
    toast('Audio uploaded — ready to train', { icon: '🎙️' })
  }

  const handleCloneVoice = async () => {
    if (!trainingAudio) { toast.error('Upload an audio sample first'); return }
    setCloning(true)
    await new Promise(r => setTimeout(r, 2200))
    setCloning(false)
    setCloned(true)
    upd('selectedVoice', 'custom')
    toast.success('Voice clone created! "Custom Clone" is now available.')
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    toast.success('AI agent settings saved!')
  }

  const typeIcon = (t) => ({ pdf: '📄', xlsx: '📊', docx: '📝', mp3: '🎵', wav: '🎵' }[t] || '📎')

  return (
    <div>
      {/* Identity */}
      <SectionCard title="Agent Identity" subtitle="How your AI assistant presents itself">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldGroup label="Agent Name">
            <input className="bloki-input w-full" value={form.name} onChange={e => upd('name', e.target.value)} placeholder="e.g. Bloki AI" />
          </FieldGroup>
          <FieldGroup label="Response Language">
            <select className="bloki-input w-full" value={form.language} onChange={e => upd('language', e.target.value)}>
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="auto">Auto-detect</option>
            </select>
          </FieldGroup>
        </div>
      </SectionCard>

      {/* Personality */}
      <SectionCard title="Personality" subtitle="Choose how the AI communicates">
        <div className="grid grid-cols-2 gap-3">
          {PERSONALITIES.map(p => (
            <button key={p.id} onClick={() => upd('personality', p.id)}
              className={cn('text-left p-4 rounded-xl border-2 transition-all', form.personality === p.id ? 'border-primary bg-primary-50' : 'border-bloki-border hover:border-primary-200')}>
              <p className={cn('text-[13px] font-semibold', form.personality === p.id ? 'text-primary' : 'text-bloki-text-primary')}>{p.label}</p>
              <p className="text-[11px] text-bloki-text-secondary mt-0.5">{p.desc}</p>
            </button>
          ))}
        </div>
      </SectionCard>

      {/* Response style */}
      <SectionCard title="Response Style">
        <FieldGroup label="Detail level">
          <div className="flex gap-2 mt-1">
            {['brief', 'balanced', 'detailed'].map(s => (
              <button key={s} onClick={() => upd('responseStyle', s)}
                className={cn('flex-1 py-2 rounded-xl text-[12px] font-medium capitalize transition-all border', form.responseStyle === s ? 'bg-primary text-white border-primary' : 'border-bloki-border text-bloki-text-secondary hover:border-primary-200')}>
                {s}
              </button>
            ))}
          </div>
        </FieldGroup>
      </SectionCard>

      {/* Focus areas */}
      <SectionCard title="Focus Areas" subtitle="Topics the AI prioritizes in its responses">
        <div className="flex flex-wrap gap-2">
          {FOCUS_AREAS.map(area => {
            const active = form.focusAreas.includes(area)
            return (
              <button key={area} onClick={() => toggleFocus(area)}
                className={cn('px-3 py-1.5 rounded-pill text-[12px] font-medium transition-all border', active ? 'bg-primary-50 text-primary border-primary-200' : 'border-bloki-border text-bloki-text-secondary hover:border-primary-200')}>
                {active && <Check size={10} className="inline mr-1" />}{area}
              </button>
            )
          })}
        </div>
      </SectionCard>

      {/* Behavior */}
      <SectionCard title="Behavior">
        <div className="divide-y divide-bloki-border">
          <Toggle value={form.autoSuggest} onChange={v => upd('autoSuggest', v)} label="Auto-suggest responses" description="AI pre-fills reply drafts in Conversations" />
          <Toggle value={form.learnFromConversations} onChange={v => upd('learnFromConversations', v)} label="Learn from conversations" description="AI improves based on your team's interactions" />
          <Toggle value={form.proactiveInsights} onChange={v => upd('proactiveInsights', v)} label="Proactive insights" description="AI surfaces deal risks and opportunities automatically" />
        </div>
      </SectionCard>

      {/* ── Custom Instructions ── */}
      <SectionCard title="Custom Instructions" subtitle="Instrucción principal — define el comportamiento base del agente">
        {/* Info banner */}
        <div className="flex gap-3 p-3.5 rounded-xl bg-secondary-50 border border-secondary-100 mb-4">
          <Sparkles size={14} className="text-secondary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-[12px] font-semibold text-secondary">Cómo funciona el conocimiento del agente</p>
            <p className="text-[12px] text-bloki-text-secondary mt-0.5 leading-relaxed">
              <strong>1. Instrucción principal</strong> (este campo) — define la personalidad, contexto y reglas fijas del agente.<br />
              <strong>2. Base de datos</strong> — el agente consulta automáticamente tus propiedades, contratos y leads en tiempo real.<br />
              <strong>3. Documentos cargados</strong> — catálogos, guías de precios y materiales adicionales que entrenas abajo.
            </p>
          </div>
        </div>
        <textarea
          className="bloki-input w-full min-h-[130px] resize-none leading-relaxed"
          value={form.customInstructions}
          onChange={e => upd('customInstructions', e.target.value)}
        />
        <button onClick={() => openAICopilotWith('Ayúdame a redactar las instrucciones personalizadas para un asistente de IA de una agencia inmobiliaria de lujo en CDMX.')}
          className="mt-3 flex items-center gap-2 text-[12px] text-primary font-medium hover:underline">
          <Sparkles size={12} /> Generar con IA
        </button>
      </SectionCard>

      {/* ── Knowledge Base: Real Estate Assets ── */}
      <SectionCard title="Knowledge Base — Real Estate Assets" subtitle="Activos inmobiliarios que el agente conoce por defecto desde la base de datos">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
          {PROPERTY_KNOWLEDGE.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-bloki-bg border border-bloki-border">
              <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                <Building2 size={13} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-bloki-text-primary truncate">{p.name}</p>
                <p className="text-[11px] text-bloki-text-tertiary">{p.type} · {p.price}</p>
              </div>
              <span className={cn('px-2 py-0.5 rounded-pill text-[10px] font-semibold flex-shrink-0',
                p.status === 'Active' ? 'bg-emerald-50 text-emerald-600' :
                p.status === 'Rented' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
              )}>{p.status}</span>
            </motion.div>
          ))}
        </div>
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
          <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
          <p className="text-[12px] text-emerald-700">El agente accede automáticamente a <strong>todos los activos</strong> de tu portafolio y CRM en tiempo real.</p>
        </div>
      </SectionCard>

      {/* ── Knowledge Base: Documents ── */}
      <SectionCard
        title="Knowledge Base — Documents"
        subtitle="Sube documentos o importa desde tu sección de Documentos para entrenar al agente"
        action={
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" icon={FolderOpen} onClick={() => setShowDocsModal(true)}>Importar</Button>
            <Button variant="secondary" size="sm" icon={Upload} onClick={() => localFileRef.current?.click()}>Subir</Button>
          </div>
        }
      >
        <input ref={localFileRef} type="file" accept=".pdf,.doc,.docx,.xlsx,.txt" className="hidden" onChange={handleLocalFile} />

        {kbDocs.length === 0 ? (
          <div className="py-8 text-center border-2 border-dashed border-bloki-border rounded-xl">
            <FileText size={24} className="text-bloki-text-tertiary mx-auto mb-2 opacity-40" />
            <p className="text-[13px] text-bloki-text-secondary">No hay documentos cargados</p>
            <p className="text-[11px] text-bloki-text-tertiary mt-1">Sube PDFs, Word, Excel o importa de tus documentos</p>
          </div>
        ) : (
          <div className="space-y-2">
            {kbDocs.map(doc => (
              <div key={doc.id} className="flex items-center gap-3 p-3 rounded-xl bg-bloki-bg hover:bg-white border border-transparent hover:border-bloki-border transition-all group">
                <span className="text-[18px] flex-shrink-0">{typeIcon(doc.type)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-bloki-text-primary truncate">{doc.name}</p>
                  <p className="text-[11px] text-bloki-text-tertiary">{doc.size}</p>
                </div>
                <button onClick={() => { setKbDocs(d => d.filter(x => x.id !== doc.id)); toast('Document removed from knowledge base') }}
                  className="opacity-0 group-hover:opacity-100 w-6 h-6 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:text-red-500 hover:bg-red-50 transition-all">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
        <p className="text-[11px] text-bloki-text-tertiary mt-3">Formatos soportados: PDF, DOCX, XLSX, TXT · Máx. 20 MB por archivo</p>
      </SectionCard>

      {/* ── Voice Cloning (ElevenLabs) ── */}
      <SectionCard title="Voice — ElevenLabs" subtitle="Selecciona una voz para las respuestas de voz del agente o clona tu propia voz">
        <Toggle value={form.voiceEnabled} onChange={v => upd('voiceEnabled', v)} label="Enable voice responses" description="The agent will speak using the selected voice" />

        {form.voiceEnabled && (
          <div className="mt-4 space-y-4">
            {/* Voice selector */}
            <FieldGroup label="Select Voice">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {ELEVENLABS_VOICES.map(voice => {
                  const active = form.selectedVoice === voice.id
                  const isCustom = voice.id === 'custom'
                  return (
                    <button key={voice.id} onClick={() => upd('selectedVoice', voice.id)}
                      disabled={isCustom && !cloned}
                      className={cn('flex items-center gap-2.5 p-3 rounded-xl border-2 text-left transition-all',
                        active ? 'border-primary bg-primary-50' : 'border-bloki-border hover:border-primary-200',
                        isCustom && !cloned ? 'opacity-40 cursor-not-allowed' : ''
                      )}>
                      <span className="text-[18px] flex-shrink-0">{voice.preview}</span>
                      <div className="min-w-0">
                        <p className={cn('text-[12px] font-semibold truncate', active ? 'text-primary' : 'text-bloki-text-primary')}>{voice.name}</p>
                        <p className="text-[10px] text-bloki-text-tertiary truncate">{voice.desc}</p>
                      </div>
                      {active && <Check size={12} className="text-primary ml-auto flex-shrink-0" />}
                    </button>
                  )
                })}
              </div>
              <button onClick={() => toast('Playing preview...', { icon: '🔊' })}
                className="mt-3 flex items-center gap-2 text-[12px] text-primary font-medium hover:underline">
                <Mic size={12} /> Preview selected voice
              </button>
            </FieldGroup>

            {/* Voice cloning */}
            <div className="p-4 rounded-xl border-2 border-dashed border-bloki-border bg-bloki-bg/50">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-[13px] font-semibold text-bloki-text-primary flex items-center gap-2">
                    <Mic size={14} className="text-secondary" /> Clone Your Voice
                  </p>
                  <p className="text-[11px] text-bloki-text-secondary mt-0.5">Sube al menos 30 segundos de tu voz para clonarla con ElevenLabs</p>
                </div>
                {cloned && <span className="px-2 py-0.5 rounded-pill text-[10px] font-bold bg-emerald-50 text-emerald-600">Cloned ✓</span>}
              </div>
              {trainingAudio ? (
                <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-bloki-border mb-3">
                  <span className="text-[18px]">🎙️</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-bloki-text-primary truncate">{trainingAudio.name}</p>
                    <p className="text-[11px] text-bloki-text-tertiary">{trainingAudio.size}</p>
                  </div>
                  <button onClick={() => setTrainingAudio(null)} className="text-bloki-text-tertiary hover:text-red-500 transition-colors"><X size={13} /></button>
                </div>
              ) : (
                <button onClick={() => audioFileRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-bloki-border bg-white hover:border-secondary-300 hover:bg-secondary-50 transition-all text-[12px] text-bloki-text-secondary mb-3">
                  <Upload size={14} /> Subir audio (.mp3 / .wav)
                </button>
              )}
              <input ref={audioFileRef} type="file" accept=".mp3,.wav,.m4a" className="hidden" onChange={handleAudioUpload} />
              <Button
                variant={cloned ? 'ghost' : 'secondary'}
                size="sm"
                loading={cloning}
                onClick={handleCloneVoice}
                className="w-full"
              >
                {cloned ? '✓ Voice cloned — re-train' : cloning ? 'Training...' : 'Clone Voice with ElevenLabs'}
              </Button>
            </div>
          </div>
        )}
      </SectionCard>

      <div className="flex justify-end gap-3">
        <Button variant="ghost" size="sm">Discard</Button>
        <Button variant="primary" size="sm" loading={saving} onClick={handleSave}>Save Changes</Button>
      </div>

      {/* Docs import modal */}
      <Modal open={showDocsModal} onClose={() => setShowDocsModal(false)} title="Import from Documents" subtitle="Selecciona documentos de tu biblioteca para agregar al knowledge base"
        footer={<Button variant="primary" size="sm" onClick={() => { setShowDocsModal(false); toast.success('Documents imported!') }}>Done</Button>}
      >
        <div className="space-y-2">
          {DOCS_LIBRARY.map(doc => {
            const already = kbDocs.some(d => d.id === doc.id)
            return (
              <button key={doc.id}
                onClick={() => {
                  if (already) { setKbDocs(d => d.filter(x => x.id !== doc.id)); toast('Removed from knowledge base') }
                  else { setKbDocs(d => [...d, doc]); toast.success(`"${doc.name}" added`) }
                }}
                className={cn('w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left', already ? 'border-primary bg-primary-50' : 'border-bloki-border hover:border-primary-200')}>
                <span className="text-[18px]">{typeIcon(doc.type)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-bloki-text-primary truncate">{doc.name}</p>
                  <p className="text-[11px] text-bloki-text-tertiary">{doc.size}</p>
                </div>
                {already && <Check size={14} className="text-primary flex-shrink-0" />}
              </button>
            )
          })}
        </div>
      </Modal>
    </div>
  )
}

// ─── Phone & WhatsApp tab ────────────────────────────────────────────────────
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function PhoneTab() {
  const [saving, setSaving] = useState(false)
  const [connected, setConnected] = useState(false)
  const [autoReply, setAutoReply] = useState(true)
  const [autoReplyMsg, setAutoReplyMsg] = useState('Hi! Thanks for reaching out to Bloki. One of our agents will get back to you shortly. 🏡')
  const [workHours, setWorkHours] = useState({ Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: false, Sun: false })
  const [startTime, setStartTime] = useState('09:00')
  const [endTime, setEndTime] = useState('18:00')

  const handleConnect = () => {
    toast('Opening WhatsApp Business verification...', { icon: '📲' })
    setTimeout(() => { setConnected(true); toast.success('WhatsApp Business connected!') }, 1800)
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    toast.success('Phone & WhatsApp settings saved!')
  }

  return (
    <div>
      {/* Assigned phone */}
      <SectionCard title="Assigned Phone Number" subtitle="Your BLOKI-assigned DID number for calls and SMS">
        <div className="flex items-center justify-between p-4 rounded-xl bg-bloki-bg border border-bloki-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
              <Phone size={16} className="text-primary" />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-bloki-text-primary">+52 55 4567 8901</p>
              <p className="text-[11px] text-bloki-text-tertiary">Mexico City · DID assigned</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-pill text-[11px] font-semibold bg-emerald-50 text-emerald-600">Active</span>
        </div>
        <p className="text-[12px] text-bloki-text-tertiary mt-3">To change your assigned number, contact support.</p>
      </SectionCard>

      {/* WhatsApp */}
      <SectionCard title="WhatsApp Business" subtitle="Connect your WhatsApp Business account for client messaging">
        {connected ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50 border border-emerald-100">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={20} className="text-emerald-600" />
                <div>
                  <p className="text-[13px] font-semibold text-emerald-700">Connected · +52 55 4567 8901</p>
                  <p className="text-[11px] text-emerald-600">Bloki Inmobiliaria · Verified account</p>
                </div>
              </div>
              <button onClick={() => { setConnected(false); toast('WhatsApp disconnected', { icon: '🔌' }) }}
                className="text-[12px] text-red-500 hover:underline">Disconnect</button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-16 h-16 rounded-2xl bg-[#25D366]/10 flex items-center justify-center">
              <MessageSquare size={28} className="text-[#25D366]" />
            </div>
            <div className="text-center">
              <p className="text-[14px] font-semibold text-bloki-text-primary">Connect WhatsApp Business</p>
              <p className="text-[12px] text-bloki-text-secondary mt-1 max-w-xs">Receive and reply to client messages directly from BLOKI</p>
            </div>
            <Button variant="primary" size="sm" onClick={handleConnect}>Connect Account</Button>
          </div>
        )}
      </SectionCard>

      {/* Auto-reply */}
      <SectionCard title="Auto-Reply" subtitle="Automated response when no agent is available">
        <div className="divide-y divide-bloki-border">
          <Toggle value={autoReply} onChange={setAutoReply} label="Enable auto-reply" description="Sends an automatic message outside working hours" />
        </div>
        {autoReply && (
          <div className="mt-4">
            <FieldGroup label="Auto-reply message">
              <textarea
                className="bloki-input w-full min-h-[80px] resize-none"
                value={autoReplyMsg}
                onChange={e => setAutoReplyMsg(e.target.value)}
              />
              <p className="text-[11px] text-bloki-text-tertiary mt-1.5">{autoReplyMsg.length}/160 characters</p>
            </FieldGroup>
          </div>
        )}
      </SectionCard>

      {/* Working hours */}
      <SectionCard title="Working Hours" subtitle="When your team is available to respond">
        <div className="flex flex-wrap gap-2 mb-4">
          {DAYS.map(d => (
            <button key={d} onClick={() => setWorkHours(h => ({ ...h, [d]: !h[d] }))}
              className={cn('w-12 h-9 rounded-xl text-[12px] font-semibold transition-all', workHours[d] ? 'bg-primary text-white' : 'bg-bloki-bg text-bloki-text-secondary hover:border-primary-200 border border-bloki-border')}>
              {d}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <FieldGroup label="Start time"><input type="time" className="bloki-input w-full" value={startTime} onChange={e => setStartTime(e.target.value)} /></FieldGroup>
          <FieldGroup label="End time"><input type="time" className="bloki-input w-full" value={endTime} onChange={e => setEndTime(e.target.value)} /></FieldGroup>
        </div>
      </SectionCard>

      <div className="flex justify-end gap-3">
        <Button variant="ghost" size="sm">Discard</Button>
        <Button variant="primary" size="sm" loading={saving} onClick={handleSave}>Save Changes</Button>
      </div>
    </div>
  )
}

// ─── Notifications tab ───────────────────────────────────────────────────────
const NOTIF_TYPES = [
  { id: 'new_lead',    icon: Users,       label: 'New Lead',       desc: 'When a new lead enters the pipeline' },
  { id: 'contract',   icon: FileText,     label: 'Contract',       desc: 'Contract status changes' },
  { id: 'payment',    icon: DollarSign,   label: 'Payment',        desc: 'Rent payments and invoices' },
  { id: 'visit',      icon: Calendar,     label: 'Property Visit', desc: 'Scheduled and completed visits' },
  { id: 'ai',         icon: Sparkles,     label: 'AI Insights',    desc: 'AI-generated deal alerts' },
  { id: 'team',       icon: Users,        label: 'Team Activity',  desc: 'Team member actions' },
]

const CHANNELS = ['Email', 'Push', 'SMS']

function NotificationsTab() {
  const [matrix, setMatrix] = useState(() => {
    const m = {}
    NOTIF_TYPES.forEach(t => {
      m[t.id] = { Email: true, Push: true, SMS: t.id !== 'team' && t.id !== 'ai' }
    })
    return m
  })
  const [saving, setSaving] = useState(false)

  const toggle = (type, channel) => {
    setMatrix(m => ({ ...m, [type]: { ...m[type], [channel]: !m[type][channel] } }))
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 700))
    setSaving(false)
    toast.success('Notification preferences saved!')
  }

  return (
    <div>
      <SectionCard title="Notification Preferences" subtitle="Choose how and when you receive notifications">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left pb-3 text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">Event</th>
                {CHANNELS.map(c => (
                  <th key={c} className="text-center pb-3 text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider px-4">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-bloki-border">
              {NOTIF_TYPES.map(type => {
                const Icon = type.icon
                return (
                  <tr key={type.id}>
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-bloki-bg flex items-center justify-center">
                          <Icon size={14} className="text-bloki-text-secondary" />
                        </div>
                        <div>
                          <p className="text-[13px] font-medium text-bloki-text-primary">{type.label}</p>
                          <p className="text-[11px] text-bloki-text-tertiary">{type.desc}</p>
                        </div>
                      </div>
                    </td>
                    {CHANNELS.map(channel => (
                      <td key={channel} className="text-center py-3.5 px-4">
                        <button onClick={() => toggle(type.id, channel)}
                          className={cn('w-6 h-6 rounded-lg mx-auto flex items-center justify-center transition-all', matrix[type.id]?.[channel] ? 'bg-primary' : 'bg-bloki-bg border border-bloki-border hover:border-primary-200')}>
                          {matrix[type.id]?.[channel] && <Check size={11} className="text-white" />}
                        </button>
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </SectionCard>
      <div className="flex justify-end">
        <Button variant="primary" size="sm" loading={saving} onClick={handleSave}>Save Preferences</Button>
      </div>
    </div>
  )
}

// ─── Security tab ────────────────────────────────────────────────────────────
const SESSIONS = [
  { id: 's1', device: 'MacBook Pro · Chrome', location: 'Mexico City, MX', time: 'Active now',      current: true },
  { id: 's2', device: 'iPhone 15 · Safari',   location: 'Mexico City, MX', time: '2 hours ago',    current: false },
  { id: 's3', device: 'Windows · Edge',       location: 'Guadalajara, MX', time: 'Yesterday 3:45 PM', current: false },
]

function SecurityTab() {
  const [show, setShow] = useState({ current: false, new: false, confirm: false })
  const [twoFA, setTwoFA] = useState(false)
  const [showQR, setShowQR] = useState(false)
  const [sessions, setSessions] = useState(SESSIONS)
  const [pwForm, setPwForm] = useState({ current: '', new: '', confirm: '' })
  const [saving, setSaving] = useState(false)

  const handleChangePassword = async () => {
    if (!pwForm.current) { toast.error('Current password required'); return }
    if (pwForm.new.length < 8) { toast.error('Password must be at least 8 characters'); return }
    if (pwForm.new !== pwForm.confirm) { toast.error('Passwords do not match'); return }
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    setPwForm({ current: '', new: '', confirm: '' })
    toast.success('Password updated successfully!')
  }

  const handleEnable2FA = () => {
    if (!twoFA) { setShowQR(true) } else { setTwoFA(false); toast('Two-factor authentication disabled', { icon: '🔓' }) }
  }

  const handleConfirm2FA = () => {
    setTwoFA(true)
    setShowQR(false)
    toast.success('2FA enabled!')
  }

  const revokeSession = (id) => {
    setSessions(s => s.filter(sess => sess.id !== id))
    toast.success('Session revoked')
  }

  return (
    <div>
      {/* Password */}
      <SectionCard title="Change Password" subtitle="Use a strong, unique password for your account">
        <div className="space-y-4">
          {[['current', 'Current Password'], ['new', 'New Password'], ['confirm', 'Confirm New Password']].map(([k, label]) => (
            <FieldGroup key={k} label={label}>
              <div className="relative">
                <input
                  type={show[k] ? 'text' : 'password'}
                  className="bloki-input w-full pr-12"
                  placeholder={k === 'new' ? 'Min. 8 characters' : '••••••••'}
                  value={pwForm[k]}
                  onChange={e => setPwForm(f => ({ ...f, [k]: e.target.value }))}
                />
                <button type="button" onClick={() => setShow(s => ({ ...s, [k]: !s[k] }))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-bloki-text-tertiary hover:text-bloki-text-primary">
                  {show[k] ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </FieldGroup>
          ))}
          <div className="flex justify-end">
            <Button variant="primary" size="sm" loading={saving} onClick={handleChangePassword}>Update Password</Button>
          </div>
        </div>
      </SectionCard>

      {/* 2FA */}
      <SectionCard title="Two-Factor Authentication" subtitle="Add an extra layer of security to your account">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', twoFA ? 'bg-emerald-50' : 'bg-bloki-bg')}>
              <Smartphone size={16} className={twoFA ? 'text-emerald-600' : 'text-bloki-text-secondary'} />
            </div>
            <div>
              <p className="text-[13px] font-medium text-bloki-text-primary">Authenticator App</p>
              <p className="text-[12px] text-bloki-text-tertiary">{twoFA ? 'Enabled · TOTP app connected' : 'Not configured'}</p>
            </div>
          </div>
          <Button variant={twoFA ? 'ghost' : 'secondary'} size="sm" onClick={handleEnable2FA}>
            {twoFA ? 'Disable' : 'Enable'}
          </Button>
        </div>
      </SectionCard>

      {/* Sessions */}
      <SectionCard title="Active Sessions" subtitle="Devices currently logged into your account">
        <div className="space-y-2">
          {sessions.map(s => (
            <div key={s.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-bloki-bg transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-bloki-bg flex items-center justify-center">
                  <Lock size={14} className="text-bloki-text-secondary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-medium text-bloki-text-primary">{s.device}</p>
                    {s.current && <span className="px-2 py-0.5 rounded-pill text-[10px] font-semibold bg-emerald-50 text-emerald-600">Current</span>}
                  </div>
                  <p className="text-[11px] text-bloki-text-tertiary">{s.location} · {s.time}</p>
                </div>
              </div>
              {!s.current && (
                <button onClick={() => revokeSession(s.id)}
                  className="text-[12px] text-red-500 hover:underline font-medium">Revoke</button>
              )}
            </div>
          ))}
        </div>
        {sessions.filter(s => !s.current).length > 0 && (
          <button onClick={() => { setSessions(s => s.filter(sess => sess.current)); toast.success('All other sessions revoked') }}
            className="mt-3 text-[12px] text-red-500 font-medium hover:underline">Revoke all other sessions</button>
        )}
      </SectionCard>

      {/* QR Modal */}
      <Modal open={showQR} onClose={() => setShowQR(false)} title="Setup Two-Factor Authentication" subtitle="Scan this QR code with your authenticator app"
        footer={<div className="flex justify-between"><Button variant="ghost" size="sm" onClick={() => setShowQR(false)}>Cancel</Button><Button variant="primary" size="sm" onClick={handleConfirm2FA}>I've scanned it</Button></div>}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-40 h-40 rounded-2xl bg-bloki-bg border-2 border-dashed border-bloki-border flex items-center justify-center">
            <QrCode size={64} className="text-bloki-text-tertiary" />
          </div>
          <div className="text-center">
            <p className="text-[13px] text-bloki-text-secondary">Or enter this code manually:</p>
            <div className="flex items-center gap-2 mt-2 px-4 py-2 rounded-xl bg-bloki-bg border border-bloki-border">
              <code className="text-[13px] font-mono text-bloki-text-primary tracking-widest">JBSWY3DPEHPK3PXP</code>
              <button onClick={() => { navigator.clipboard?.writeText('JBSWY3DPEHPK3PXP'); toast.success('Copied!') }}>
                <Copy size={13} className="text-bloki-text-tertiary hover:text-primary transition-colors" />
              </button>
            </div>
          </div>
          <p className="text-[11px] text-bloki-text-tertiary text-center">Use Google Authenticator, Authy, or any TOTP app.</p>
        </div>
      </Modal>
    </div>
  )
}

// ─── Billing tab ─────────────────────────────────────────────────────────────
const INVOICES = [
  { id: 'inv-001', date: 'Apr 1, 2026',  amount: '$1,299 MXN', status: 'paid' },
  { id: 'inv-002', date: 'Mar 1, 2026',  amount: '$1,299 MXN', status: 'paid' },
  { id: 'inv-003', date: 'Feb 1, 2026',  amount: '$1,299 MXN', status: 'paid' },
  { id: 'inv-004', date: 'Jan 1, 2026',  amount: '$1,299 MXN', status: 'paid' },
]

function UsageMeter({ label, used, total, color = 'bg-primary' }) {
  const pct = Math.min((used / total) * 100, 100)
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <p className="text-[12px] font-medium text-bloki-text-secondary">{label}</p>
        <p className="text-[11px] text-bloki-text-tertiary">{used} / {total}</p>
      </div>
      <div className="h-2 bg-bloki-bg rounded-full overflow-hidden">
        <motion.div className={cn('h-full rounded-full', pct > 85 ? 'bg-red-500' : color)} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
      </div>
    </div>
  )
}

function BillingTab() {
  const [showUpgrade, setShowUpgrade] = useState(false)

  return (
    <div>
      {/* Plan card */}
      <div className="bloki-card p-6 mb-5 bg-gradient-to-br from-primary-50 to-secondary-50 border-primary-100">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-1 rounded-pill text-[11px] font-bold bg-primary text-white">PRO</span>
              <span className="text-[13px] text-bloki-text-secondary">Plan</span>
            </div>
            <p className="text-[28px] font-heading font-bold text-bloki-text-primary tracking-tight">$1,299 <span className="text-[14px] font-normal text-bloki-text-secondary">MXN / month</span></p>
          </div>
          <Button variant="primary" size="sm" icon={Zap} onClick={() => setShowUpgrade(true)}>Upgrade</Button>
        </div>
        <div className="flex flex-wrap gap-3">
          {['5 agents', 'Unlimited leads', 'AI Copilot', 'WhatsApp integration', '50 GB storage'].map(f => (
            <span key={f} className="flex items-center gap-1.5 text-[12px] text-bloki-text-secondary">
              <Check size={11} className="text-primary" />{f}
            </span>
          ))}
        </div>
        <p className="text-[11px] text-bloki-text-tertiary mt-4">Next billing: May 1, 2026 · Auto-renew on</p>
      </div>

      {/* Usage */}
      <SectionCard title="Usage This Month" subtitle="Track your resource consumption">
        <UsageMeter label="Team Members" used={4} total={5} />
        <UsageMeter label="AI Requests" used={1842} total={3000} color="bg-secondary" />
        <UsageMeter label="Storage" used={42.4} total={50} />
        <UsageMeter label="WhatsApp Messages" used={287} total={500} color="bg-blue-500" />
      </SectionCard>

      {/* Invoices */}
      <SectionCard title="Invoice History">
        <div className="space-y-1">
          {INVOICES.map(inv => (
            <div key={inv.id} className="flex items-center justify-between px-3 py-3 rounded-xl hover:bg-bloki-bg transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-bloki-bg flex items-center justify-center">
                  <FileText size={13} className="text-bloki-text-secondary" />
                </div>
                <div>
                  <p className="text-[13px] font-medium text-bloki-text-primary">{inv.date}</p>
                  <p className="text-[11px] text-bloki-text-tertiary">{inv.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-semibold text-bloki-text-primary">{inv.amount}</span>
                <span className="px-2 py-0.5 rounded-pill text-[10px] font-semibold bg-emerald-50 text-emerald-600">{inv.status}</span>
                <button onClick={() => toast('Downloading invoice...', { icon: '📄' })} className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-white hover:shadow-soft transition-all">
                  <Download size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Cancel */}
      <div className="bloki-card p-5 border-red-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] font-semibold text-bloki-text-primary">Cancel Subscription</p>
            <p className="text-[12px] text-bloki-text-secondary mt-0.5">Your data will be retained for 30 days after cancellation.</p>
          </div>
          <button onClick={() => toast('Please contact support to cancel your subscription.', { icon: '📧' })}
            className="text-[13px] text-red-500 font-medium hover:underline">Cancel Plan</button>
        </div>
      </div>

      {/* Upgrade Modal */}
      <Modal open={showUpgrade} onClose={() => setShowUpgrade(false)} title="Upgrade Your Plan" subtitle="Unlock more features for your team"
        footer={<Button variant="primary" size="sm" onClick={() => { toast.success('Redirecting to checkout...'); setShowUpgrade(false) }}>Get Enterprise</Button>}
      >
        <div className="space-y-3">
          {[
            { name: 'Pro', price: '$1,299 MXN', features: ['5 agents', '3,000 AI req/mo', '50 GB', 'WhatsApp'], current: true },
            { name: 'Business', price: '$2,999 MXN', features: ['15 agents', '10,000 AI req/mo', '200 GB', 'WhatsApp + SMS'], current: false },
            { name: 'Enterprise', price: 'Custom', features: ['Unlimited agents', 'Unlimited AI', 'Unlimited storage', 'Dedicated support'], current: false },
          ].map(plan => (
            <div key={plan.name} className={cn('p-4 rounded-xl border-2 transition-all', plan.current ? 'border-primary bg-primary-50' : 'border-bloki-border hover:border-primary-200')}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[14px] font-bold text-bloki-text-primary">{plan.name}</p>
                <div className="flex items-center gap-2">
                  <p className="text-[13px] font-semibold text-bloki-text-primary">{plan.price}</p>
                  {plan.current && <span className="px-2 py-0.5 text-[10px] font-bold rounded-pill bg-primary text-white">Current</span>}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {plan.features.map(f => (
                  <span key={f} className="flex items-center gap-1 text-[11px] text-bloki-text-secondary">
                    <Check size={10} className="text-primary" />{f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  )
}

// ─── Main SettingsPage ───────────────────────────────────────────────────────
export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('workspace')

  const TAB_CONTENT = {
    profile:       <ProfileTab />,
    workspace:     <WorkspaceTab />,
    team:          <TeamTab />,
    ai:            <AITab />,
    phone:         <PhoneTab />,
    notifications: <NotificationsTab />,
    security:      <SecurityTab />,
    billing:       <BillingTab />,
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-h2 font-heading font-bold text-bloki-text-primary">Settings</h1>
        <p className="text-body text-bloki-text-secondary mt-1">Manage your profile, workspace, team, AI agent, and more</p>
      </div>

      <div className="flex gap-6 items-start">
        {/* Left nav */}
        <aside className="w-56 flex-shrink-0 sticky top-6">
          <div className="bloki-card p-2 space-y-0.5">
            {TABS.map(tab => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all', active ? 'bg-primary-50 text-primary' : 'text-bloki-text-secondary hover:bg-bloki-bg hover:text-bloki-text-primary')}>
                  <Icon size={16} className={active ? 'text-primary' : 'text-bloki-text-tertiary'} />
                  <span className="text-[13px] font-medium">{tab.label}</span>
                  {active && <ChevronRight size={12} className="ml-auto text-primary" />}
                </button>
              )
            })}
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {TAB_CONTENT[activeTab]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
