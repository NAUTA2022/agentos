import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus, Search, Grid3X3, List, MapPin, BedDouble, Bath, Maximize2,
  Eye, Users, Building2, ChevronLeft, ChevronRight, Share2,
  Phone, Mail, X, CheckCircle, Wifi, Car, Dumbbell, Waves,
  Shield, Coffee, Star, Send, Copy, ExternalLink, Heart,
  Calendar, TrendingUp, Clock, Key, RefreshCw, UserCheck, Lock
} from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import PropertyCard from '@/components/ui/PropertyCard'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { useAppStore } from '@/stores/appStore'
import { formatCurrency } from '@/lib/utils'

const FILTERS = ['All', 'Active', 'Pending', 'Sold', 'Rented']
const TYPES = ['All Types', 'Apartment', 'House', 'Studio', 'Penthouse']
const AGENTS = ['Alejandro Reyes', 'Sofia Martinez', 'Carlos López', 'Ana Torres']

// Simulated extra gallery images per property
const GALLERY_EXTRAS = [
  'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=1200&q=80',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80',
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80',
  'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1200&q=80',
]

const AMENITIES = [
  { icon: Wifi, label: 'High-speed WiFi' },
  { icon: Car, label: 'Parking included' },
  { icon: Dumbbell, label: 'Gym & Fitness' },
  { icon: Waves, label: 'Pool & Spa' },
  { icon: Shield, label: '24/7 Security' },
  { icon: Coffee, label: 'Concierge' },
]

function AddPropertyModal({ open, onClose }) {
  const { addProperty } = useAppStore()
  const [form, setForm] = useState({
    title: '', type: 'Apartment', status: 'active', price: '',
    area: '', bedrooms: '', bathrooms: '', location: '', agent: AGENTS[0]
  })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.title || !form.price || !form.location) { toast.error('Complete the required fields'); return }
    addProperty({
      ...form,
      price: Number(form.price), area: Number(form.area) || 0,
      bedrooms: Number(form.bedrooms) || 0, bathrooms: Number(form.bathrooms) || 0,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'
    })
    toast.success('Property added successfully!')
    setForm({ title: '', type: 'Apartment', status: 'active', price: '', area: '', bedrooms: '', bathrooms: '', location: '', agent: AGENTS[0] })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Property" subtitle="Enter the details of the new listing"
      footer={
        <div className="flex justify-between">
          <Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button>
          <Button variant="primary" size="sm" onClick={handleSubmit}>Add Property</Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Title *</label>
          <input className="bloki-input w-full" placeholder="e.g. Penthouse 42A — Polanco" value={form.title} onChange={e => upd('title', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Type</label>
            <select className="bloki-input w-full" value={form.type} onChange={e => upd('type', e.target.value)}>
              {['Apartment', 'House', 'Studio', 'Penthouse', 'Office'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Status</label>
            <select className="bloki-input w-full" value={form.status} onChange={e => upd('status', e.target.value)}>
              {['active', 'pending', 'sold', 'rented'].map(s => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Price (MXN) *</label>
            <input className="bloki-input w-full" type="number" placeholder="4200000" value={form.price} onChange={e => upd('price', e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Area (m²)</label>
            <input className="bloki-input w-full" type="number" placeholder="320" value={form.area} onChange={e => upd('area', e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Bedrooms</label>
            <input className="bloki-input w-full" type="number" placeholder="3" value={form.bedrooms} onChange={e => upd('bedrooms', e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Bathrooms</label>
            <input className="bloki-input w-full" type="number" placeholder="2" value={form.bathrooms} onChange={e => upd('bathrooms', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Location *</label>
          <input className="bloki-input w-full" placeholder="e.g. Polanco, CDMX" value={form.location} onChange={e => upd('location', e.target.value)} />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Assigned Agent</label>
          <select className="bloki-input w-full" value={form.agent} onChange={e => upd('agent', e.target.value)}>
            {AGENTS.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
      </div>
    </Modal>
  )
}

// ─── Tenant Access / Credential Generator ────────────────────────────────────
function TenantAccessModal({ property, onClose }) {
  const [mode, setMode] = useState('choose')   // choose | manual | auto | done
  const [tenantEmail, setTenantEmail] = useState('')
  const [tenantName, setTenantName] = useState('')
  const [generated, setGenerated] = useState(null)
  const [copying, setCopying] = useState(null)

  const genPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
    return Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  }

  const handleGenerate = (type) => {
    if (type === 'manual' && (!tenantName.trim() || !tenantEmail.trim())) {
      toast.error('Nombre y email son requeridos')
      return
    }
    const username = type === 'auto'
      ? `inquilino+${property.id}@bloki.app`
      : tenantEmail.trim()
    const password = genPassword()
    const name = type === 'auto' ? 'Inquilino' : tenantName.trim()
    setGenerated({ username, password, name, type })
    setMode('done')
    toast.success('Acceso de inquilino generado')
  }

  const copyAll = () => {
    const text = `Portal BLOKI — Acceso Inquilino\n\nPropiedad: ${property.title}\nUsuario: ${generated.username}\nContraseña: ${generated.password}\nPortal: https://bloki.app/tenant`
    navigator.clipboard?.writeText(text)
    toast.success('Credenciales copiadas al portapapeles')
  }

  const copyField = (field, val) => {
    navigator.clipboard?.writeText(val)
    setCopying(field)
    setTimeout(() => setCopying(null), 1500)
  }

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[62]"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div className="fixed inset-0 m-auto z-[63] bg-white rounded-[24px] shadow-float overflow-hidden flex flex-col"
        style={{ width: 'min(460px, calc(100vw - 32px))', maxHeight: 'calc(100vh - 48px)' }}
        initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-bloki-border flex-shrink-0">
          <div>
            <h2 className="text-[16px] font-bold text-bloki-text-primary">Acceso para inquilino</h2>
            <p className="text-[12px] text-bloki-text-tertiary mt-0.5 truncate max-w-[280px]">{property.title}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg"><X size={15} /></button>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          {mode === 'choose' && (
            <div className="space-y-4">
              <p className="text-[13px] text-bloki-text-secondary leading-relaxed">
                Genera credenciales de acceso para que tu inquilino pueda entrar a su portal personal, ver su contrato, historial de pagos y comunicarse contigo.
              </p>
              <div className="space-y-3 mt-2">
                <motion.button whileHover={{ x: 2 }} onClick={() => setMode('manual')}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl border border-bloki-border hover:border-primary-300 hover:bg-primary-50/30 transition-all text-left group">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <UserCheck size={20} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] font-semibold text-bloki-text-primary">Crear cuenta manual</p>
                    <p className="text-[12px] text-bloki-text-tertiary">Ingresa el nombre y email del inquilino</p>
                  </div>
                  <ChevronRight size={15} className="text-bloki-text-tertiary group-hover:text-primary transition-colors" />
                </motion.button>
                <motion.button whileHover={{ x: 2 }} onClick={() => handleGenerate('auto')}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl border border-bloki-border hover:border-primary-300 hover:bg-primary-50/30 transition-all text-left group">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <RefreshCw size={20} className="text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] font-semibold text-bloki-text-primary">Generar automáticamente</p>
                    <p className="text-[12px] text-bloki-text-tertiary">Genera usuario y contraseña listos para compartir</p>
                  </div>
                  <ChevronRight size={15} className="text-bloki-text-tertiary group-hover:text-primary transition-colors" />
                </motion.button>
              </div>
              <div className="mt-4 flex items-start gap-2 p-3.5 rounded-xl bg-bloki-bg border border-bloki-border">
                <Shield size={13} className="text-bloki-text-tertiary flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-bloki-text-tertiary leading-relaxed">El inquilino inicia sesión con estas credenciales y accede directamente a su portal con todos los detalles de la propiedad.</p>
              </div>
            </div>
          )}

          {mode === 'manual' && (
            <div className="space-y-4">
              <button onClick={() => setMode('choose')} className="flex items-center gap-1.5 text-[12px] text-primary font-medium hover:underline mb-2">← Volver</button>
              <div>
                <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">Nombre completo del inquilino *</label>
                <input className="bloki-input w-full" placeholder="ej. Carlos Ramírez" value={tenantName} onChange={e => setTenantName(e.target.value)} />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">Email del inquilino *</label>
                <input className="bloki-input w-full" type="email" placeholder="carlos@email.com" value={tenantEmail} onChange={e => setTenantEmail(e.target.value)} />
              </div>
              <p className="text-[11px] text-bloki-text-tertiary">La contraseña se generará automáticamente. El inquilino podrá cambiarla en su primer inicio de sesión.</p>
              <button onClick={() => handleGenerate('manual')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary text-white text-[14px] font-semibold hover:bg-primary/90 transition-all mt-2">
                <Key size={15} /> Crear acceso
              </button>
            </div>
          )}

          {mode === 'done' && generated && (
            <div className="space-y-4">
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center text-center py-4">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h3 className="text-[17px] font-bold text-bloki-text-primary">¡Acceso creado!</h3>
                <p className="text-[13px] text-bloki-text-tertiary mt-1">Comparte estas credenciales con {generated.name}</p>
              </motion.div>

              <div className="bg-bloki-bg rounded-2xl border border-bloki-border overflow-hidden">
                {[
                  { label: 'Portal', value: 'https://bloki.app/tenant', field: 'portal' },
                  { label: 'Usuario', value: generated.username, field: 'user' },
                  { label: 'Contraseña', value: generated.password, field: 'pass' },
                  { label: 'Propiedad', value: property.title, field: 'prop' },
                ].map(({ label, value, field }) => (
                  <div key={field} className="flex items-center justify-between px-4 py-3 border-b border-bloki-border last:border-0">
                    <div>
                      <p className="text-[10px] text-bloki-text-tertiary font-medium">{label}</p>
                      <p className="text-[13px] font-semibold text-bloki-text-primary font-mono truncate max-w-[260px]">{value}</p>
                    </div>
                    <button onClick={() => copyField(field, value)}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${copying === field ? 'bg-green-100 text-green-600' : 'bg-white border border-bloki-border text-bloki-text-tertiary hover:text-primary'}`}>
                      {copying === field ? <CheckCircle size={11} /> : <Copy size={11} />}
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 mt-4">
                <button onClick={copyAll}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border border-bloki-border text-[13px] font-semibold text-bloki-text-secondary hover:bg-bloki-bg transition-all">
                  <Copy size={14} /> Copiar todo
                </button>
                <button onClick={() => { toast.success(`Credenciales enviadas a ${generated.username}`); onClose() }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-all">
                  <Mail size={14} /> Enviar por email
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

// ─── Marketplace-Style Property Detail ───────────────────────────────────────
function PropertyDetailModal({ property, onClose }) {
  const { deleteProperty } = useAppStore()
  const [activeImg, setActiveImg] = useState(0)
  const [liked, setLiked] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [contactSent, setContactSent] = useState(false)
  const [showTenantAccess, setShowTenantAccess] = useState(false)

  if (!property) return null

  const allImages = [property.image, ...GALLERY_EXTRAS].map(
    (url, i) => url || `https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80`
  )

  const handleShare = () => {
    const link = `https://bloki.app/listing/${property.id}`
    navigator.clipboard?.writeText(link).catch(() => {})
    toast.success('Client link copied! Share it anywhere.')
  }

  const handleContact = () => {
    if (!contactForm.name || !contactForm.email) { toast.error('Please fill in your name and email'); return }
    setContactSent(true)
    toast.success('Message sent to agent!')
  }

  const prevImg = () => setActiveImg(i => (i === 0 ? allImages.length - 1 : i - 1))
  const nextImg = () => setActiveImg(i => (i === allImages.length - 1 ? 0 : i + 1))

  const statusColors = {
    active: 'bg-emerald-500',
    pending: 'bg-amber-500',
    sold: 'bg-bloki-text-tertiary',
    rented: 'bg-blue-500',
  }

  return (
    <AnimatePresence>
      {property && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel — slides in from right */}
          <motion.div
            className="fixed inset-y-0 right-0 z-[61] bg-white flex flex-col overflow-hidden"
            style={{ width: 'min(980px, 100vw)' }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            {/* ── Top bar ── */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-bloki-border flex-shrink-0 bg-white z-10">
              <div className="flex items-center gap-3">
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg hover:text-bloki-text-primary transition-all"
                >
                  <X size={18} />
                </button>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${statusColors[property.status] || 'bg-emerald-500'}`} />
                  <span className="text-[13px] font-semibold text-bloki-text-secondary capitalize">{property.status}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLiked(l => !l)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-red-50"
                >
                  <Heart size={16} className={liked ? 'fill-red-500 text-red-500' : 'text-bloki-text-tertiary'} />
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Share2 size={14} />
                  Share to client
                </button>
              </div>
            </div>

            {/* ── Scrollable body ── */}
            <div className="flex-1 overflow-y-auto">
              <div className="flex flex-col lg:flex-row h-full">

                {/* LEFT: Gallery */}
                <div className="lg:w-[55%] flex-shrink-0">
                  {/* Main image */}
                  <div className="relative bg-bloki-bg overflow-hidden" style={{ height: '420px' }}>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeImg}
                        src={allImages[activeImg]}
                        alt={property.title}
                        className="w-full h-full object-cover"
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.35 }}
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80' }}
                      />
                    </AnimatePresence>

                    {/* Nav arrows */}
                    <button
                      onClick={prevImg}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft hover:bg-white transition-all"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={nextImg}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft hover:bg-white transition-all"
                    >
                      <ChevronRight size={18} />
                    </button>

                    {/* Counter */}
                    <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-pill bg-black/50 backdrop-blur-sm text-white text-[12px] font-medium">
                      {activeImg + 1} / {allImages.length}
                    </div>
                  </div>

                  {/* Thumbnail strip */}
                  <div className="flex gap-2 p-3 overflow-x-auto no-scrollbar bg-bloki-bg/50 border-b border-bloki-border">
                    {allImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`w-20 h-14 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-200 ${activeImg === i ? 'ring-2 ring-primary ring-offset-1' : 'opacity-60 hover:opacity-90'}`}
                      >
                        <img
                          src={img}
                          alt=""
                          className="w-full h-full object-cover"
                          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=60' }}
                        />
                      </button>
                    ))}
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-px bg-bloki-border">
                    {[
                      { icon: Eye, label: 'Views', value: property.views ?? 0, accent: false },
                      { icon: Users, label: 'Interested', value: property.leads ?? 0, accent: false },
                      { icon: Clock, label: 'Days listed', value: `${property.daysOnMarket ?? 0}d`, accent: false },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex flex-col items-center py-4 bg-white">
                        <Icon size={15} className="text-primary mb-1" />
                        <p className="text-[18px] font-bold text-bloki-text-primary">{value}</p>
                        <p className="text-[11px] text-bloki-text-tertiary">{label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Map placeholder */}
                  <div className="relative overflow-hidden bg-bloki-bg border-t border-bloki-border" style={{ height: '180px' }}>
                    <img
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1000&q=70"
                      alt="Location"
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-primary shadow-glow-primary flex items-center justify-center mb-1">
                        <MapPin size={18} className="text-white" />
                      </div>
                      <span className="text-[13px] font-semibold text-bloki-text-primary bg-white/90 px-3 py-1 rounded-pill shadow-soft">
                        {property.location}
                      </span>
                    </div>
                    <button
                      onClick={() => toast('Connect a Google Maps API key to enable full map view')}
                      className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white shadow-soft text-[11px] font-medium text-bloki-text-secondary hover:text-primary transition-colors"
                    >
                      <ExternalLink size={11} /> Open in Maps
                    </button>
                  </div>
                </div>

                {/* RIGHT: Details */}
                <div className="lg:w-[45%] flex flex-col overflow-y-auto border-l border-bloki-border">
                  <div className="p-6 lg:p-8 space-y-6 flex-1">

                    {/* Title + price */}
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h1 className="text-[22px] font-heading font-bold text-bloki-text-primary leading-tight flex-1">
                          {property.title}
                        </h1>
                        <Badge status={property.status} />
                      </div>
                      <div className="flex items-center gap-1.5 mb-4">
                        <MapPin size={13} className="text-bloki-text-tertiary flex-shrink-0" />
                        <span className="text-[13px] text-bloki-text-secondary">{property.location}</span>
                      </div>
                      <div className="flex items-end gap-3">
                        <p className="text-[32px] font-heading font-black text-bloki-text-primary leading-none">
                          {formatCurrency(property.price, 'MXN')}
                        </p>
                        {property.type !== 'Rented' && (
                          <span className="text-[12px] text-bloki-text-tertiary mb-1 pb-0.5">MXN</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={12} className={s <= 4 ? 'fill-amber-400 text-amber-400' : 'text-bloki-border-md'} />
                        ))}
                        <span className="text-[11px] text-bloki-text-tertiary ml-1">4.8 · Premium listing</span>
                      </div>
                    </div>

                    {/* Key specs */}
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: BedDouble, label: 'Bedrooms', value: property.bedrooms, color: 'bg-violet-50 text-violet-600' },
                        { icon: Bath, label: 'Bathrooms', value: property.bathrooms, color: 'bg-sky-50 text-sky-600' },
                        { icon: Maximize2, label: 'Total area', value: `${property.area} m²`, color: 'bg-emerald-50 text-emerald-600' },
                        { icon: Building2, label: 'Property type', value: property.type, color: 'bg-amber-50 text-amber-600' },
                      ].map(({ icon: Icon, label, value, color }) => (
                        <div key={label} className="flex items-center gap-3 p-3.5 rounded-2xl bg-bloki-bg border border-bloki-border">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                            <Icon size={16} />
                          </div>
                          <div>
                            <p className="text-[15px] font-bold text-bloki-text-primary leading-none">{value}</p>
                            <p className="text-[11px] text-bloki-text-tertiary mt-0.5">{label}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Description */}
                    <div>
                      <h3 className="text-[14px] font-semibold text-bloki-text-primary mb-2">About this property</h3>
                      <p className="text-[13px] text-bloki-text-secondary leading-relaxed">
                        Discover unparalleled comfort in this exceptional {property.type.toLowerCase()} located in the prestigious {property.location}.
                        Featuring {property.bedrooms} spacious bedrooms, {property.bathrooms} bathrooms, and {property.area}m² of carefully
                        designed living space. This property offers the perfect blend of modern architecture and upscale finishes,
                        surrounded by the best dining, shopping, and cultural experiences the city has to offer.
                      </p>
                    </div>

                    {/* Amenities */}
                    <div>
                      <h3 className="text-[14px] font-semibold text-bloki-text-primary mb-3">Amenities & Features</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {AMENITIES.map(({ icon: Icon, label }) => (
                          <div key={label} className="flex items-center gap-2.5 py-2 px-3 rounded-xl bg-bloki-bg">
                            <CheckCircle size={14} className="text-emerald-500 flex-shrink-0" />
                            <span className="text-[12px] text-bloki-text-secondary">{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Agent card */}
                    <div className="p-4 rounded-2xl border border-bloki-border bg-gradient-to-br from-primary-50 to-secondary-50">
                      <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Listing agent</p>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-11 h-11 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[15px] font-bold flex-shrink-0">
                          {property.agent?.charAt(0) ?? 'A'}
                        </div>
                        <div className="flex-1">
                          <p className="text-[14px] font-semibold text-bloki-text-primary">{property.agent}</p>
                          <p className="text-[11px] text-bloki-text-tertiary">Certified Real Estate Agent · BLOKI</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            {[1,2,3,4,5].map(s => (
                              <Star key={s} size={10} className="fill-amber-400 text-amber-400" />
                            ))}
                            <span className="text-[10px] text-bloki-text-tertiary ml-1">5.0</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => toast('Calling agent...')}
                            className="w-9 h-9 rounded-xl bg-white border border-bloki-border flex items-center justify-center text-bloki-text-secondary hover:text-primary hover:border-primary-200 transition-all"
                          >
                            <Phone size={14} />
                          </button>
                          <button
                            onClick={() => toast('Opening email client...')}
                            className="w-9 h-9 rounded-xl bg-white border border-bloki-border flex items-center justify-center text-bloki-text-secondary hover:text-primary hover:border-primary-200 transition-all"
                          >
                            <Mail size={14} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Contact form */}
                    <div>
                      <h3 className="text-[14px] font-semibold text-bloki-text-primary mb-3">Contact for more information</h3>
                      {contactSent ? (
                        <motion.div
                          className="flex flex-col items-center py-8 px-4 rounded-2xl bg-emerald-50 border border-emerald-100"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                        >
                          <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center mb-3">
                            <CheckCircle size={22} className="text-white" />
                          </div>
                          <p className="text-[15px] font-semibold text-emerald-700 mb-1">Message sent!</p>
                          <p className="text-[12px] text-emerald-600 text-center">The agent will contact you within 24 hours.</p>
                          <button
                            onClick={() => setContactSent(false)}
                            className="mt-4 text-[12px] text-emerald-600 underline hover:no-underline"
                          >
                            Send another message
                          </button>
                        </motion.div>
                      ) : (
                        <div className="space-y-3">
                          <input
                            className="bloki-input w-full text-[13px]"
                            placeholder="Your full name"
                            value={contactForm.name}
                            onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))}
                          />
                          <input
                            className="bloki-input w-full text-[13px]"
                            placeholder="Email address"
                            type="email"
                            value={contactForm.email}
                            onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))}
                          />
                          <textarea
                            className="bloki-input w-full text-[13px] resize-none"
                            rows={3}
                            placeholder="I'm interested in this property and would like to schedule a visit..."
                            value={contactForm.message}
                            onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))}
                          />
                          <button
                            onClick={handleContact}
                            className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-primary text-white text-[14px] font-semibold hover:bg-primary/90 active:scale-[0.98] transition-all"
                          >
                            <Send size={14} />
                            Send message
                          </button>
                        </div>
                      )}
                    </div>

                    {/* External share link */}
                    <div className="p-4 rounded-2xl bg-bloki-bg border border-bloki-border">
                      <p className="text-[12px] font-semibold text-bloki-text-secondary mb-2 flex items-center gap-1.5">
                        <ExternalLink size={13} className="text-primary" />
                        Client-facing link
                      </p>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 text-[11px] text-bloki-text-tertiary bg-white border border-bloki-border rounded-xl px-3 py-2 truncate font-mono">
                          bloki.app/listing/{property.id}
                        </code>
                        <button
                          onClick={handleShare}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-[12px] font-medium hover:bg-primary/90 transition-colors flex-shrink-0"
                        >
                          <Copy size={12} /> Copy
                        </button>
                      </div>
                      <p className="text-[11px] text-bloki-text-tertiary mt-2">
                        Share this link with clients — they'll see the full listing with contact options.
                      </p>
                    </div>
                  </div>

                  {/* Sticky footer actions */}
                  <div className="sticky bottom-0 bg-white border-t border-bloki-border p-4 flex items-center gap-3 flex-wrap">
                    <button
                      onClick={() => { deleteProperty(property.id); toast.success('Property removed'); onClose() }}
                      className="px-4 py-2.5 rounded-xl text-[13px] font-medium text-red-500 hover:bg-red-50 transition-colors"
                    >
                      Delete
                    </button>
                    <div className="flex-1" />
                    <button
                      onClick={() => setShowTenantAccess(true)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold border border-primary-200 text-primary bg-primary-50 hover:bg-primary-100 transition-colors"
                    >
                      <Key size={13} />
                      Acceso inquilino
                    </button>
                    <button
                      onClick={handleShare}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-colors"
                    >
                      <Share2 size={13} />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tenant Access Modal */}
          {showTenantAccess && (
            <TenantAccessModal property={property} onClose={() => setShowTenantAccess(false)} />
          )}
        </>
      )}
    </AnimatePresence>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function PropertiesPage() {
  const { properties } = useAppStore()
  const [view, setView] = useState('grid')
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [activeType, setActiveType] = useState('All Types')
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState(null)

  const filtered = properties.filter((p) => {
    const matchStatus = activeFilter === 'All' || p.status === activeFilter.toLowerCase()
    const matchType = activeType === 'All Types' || p.type === activeType
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchType && matchSearch
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <PageHeader
        title="Properties"
        subtitle={`${filtered.length} listings · Updated just now`}
        actions={
          <>
            <Button variant="secondary" size="sm" icon={MapPin} onClick={() => toast('Map view — connect a Google Maps API key to enable')}>Map View</Button>
            <Button variant="primary" size="sm" icon={Plus} onClick={() => setShowAddModal(true)}>Add Property</Button>
          </>
        }
      />

      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-[220px] max-w-[360px]">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
          <input
            className="bloki-input w-full pl-11 pr-4"
            placeholder="Search properties..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-1 p-1 bg-bloki-bg rounded-2xl">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 ${activeFilter === f ? 'bg-white shadow-soft text-bloki-text-primary' : 'text-bloki-text-tertiary hover:text-bloki-text-secondary'}`}
            >
              {f}
            </button>
          ))}
        </div>
        <select
          className="bloki-input text-[13px] py-2.5 pr-8 cursor-pointer min-w-[140px]"
          value={activeType}
          onChange={(e) => setActiveType(e.target.value)}
        >
          {TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
        <div className="flex items-center gap-1 p-1 bg-bloki-bg rounded-xl ml-auto">
          {[{ id: 'grid', icon: Grid3X3 }, { id: 'list', icon: List }].map(({ id, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 ${view === id ? 'bg-white shadow-soft text-bloki-text-primary' : 'text-bloki-text-tertiary hover:text-bloki-text-secondary'}`}
            >
              <Icon size={15} />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'grid' ? (
          <motion.div
            key="grid"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            {filtered.map((property, i) => (
              <PropertyCard key={property.id} property={property} delay={i * 0.05} onClick={() => setSelectedProperty(property)} />
            ))}
          </motion.div>
        ) : (
          <motion.div key="list" className="bloki-card overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <table className="w-full">
              <thead>
                <tr className="border-b border-bloki-border">
                  {['Property', 'Type', 'Status', 'Price', 'Area', 'Agent', 'Days'].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <motion.tr
                    key={p.id}
                    className="data-table-row cursor-pointer"
                    onClick={() => setSelectedProperty(p)}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl overflow-hidden bg-bloki-bg flex-shrink-0">
                          <img src={p.image} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none' }} />
                        </div>
                        <div>
                          <p className="text-[13px] font-semibold text-bloki-text-primary leading-tight">{p.title}</p>
                          <p className="text-[11px] text-bloki-text-tertiary">{p.location}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[13px] text-bloki-text-secondary">{p.type}</td>
                    <td className="px-5 py-4"><Badge status={p.status} size="sm" /></td>
                    <td className="px-5 py-4 text-[13px] font-semibold text-bloki-text-primary">${(p.price / 1000000).toFixed(1)}M</td>
                    <td className="px-5 py-4 text-[13px] text-bloki-text-secondary">{p.area} m²</td>
                    <td className="px-5 py-4 text-[13px] text-bloki-text-secondary">{p.agent}</td>
                    <td className="px-5 py-4 text-[13px] text-bloki-text-tertiary">{p.daysOnMarket}d</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>

      {filtered.length === 0 && (
        <motion.div className="bloki-card p-16 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-4">
            <MapPin size={28} className="text-primary" />
          </div>
          <h3 className="text-[16px] font-semibold text-bloki-text-primary mb-2">No properties found</h3>
          <p className="text-[14px] text-bloki-text-secondary mb-6">Try adjusting your filters or search query.</p>
          <Button variant="primary" icon={Plus} onClick={() => { setSearch(''); setActiveFilter('All') }}>Clear Filters</Button>
        </motion.div>
      )}

      <AddPropertyModal open={showAddModal} onClose={() => setShowAddModal(false)} />
      <PropertyDetailModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
    </motion.div>
  )
}
