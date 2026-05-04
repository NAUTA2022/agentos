import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  Home, Calendar, CreditCard, FileText, MessageCircle, Download,
  CheckCircle, Clock, AlertCircle, X, ChevronRight, ChevronLeft, Copy,
  MapPin, Phone, Mail, Shield, ArrowRight, Receipt, Banknote,
  Smartphone, Info, QrCode, RefreshCw, Eye, EyeOff, TrendingDown,
  Plus, Camera, Lock, Upload, Send, Play, Building2, Key, Tag,
  Star, Filter
} from 'lucide-react'

/* ─── Mock data ────────────────────────────────────────────── */
const TENANT = {
  name: 'Carlos Ramírez',
  email: 'carlos.ramirez@email.com',
  phone: '+52 55 9876 5432',
  avatar: 'CR',
}

const TENANT_PROPERTIES = [
  {
    id: 'prop-001',
    type: 'rental',
    name: 'Penthouse 42A — Polanco',
    badge: 'Contrato activo',
    badgeColor: 'bg-green-500',
    photos: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    ],
    address: 'Av. Presidente Masaryk 42, Piso 4, Polanco, CDMX',
    area: '185 m²', bedrooms: 3, bathrooms: 2, parking: 2,
    amenities: ['WiFi incluido', 'Estacionamiento x2', 'Seguridad 24h', 'Gimnasio'],
    lease: {
      start: '1 Ene 2024', end: '31 Dic 2026',
      monthlyRent: 28500, currency: 'MXN',
      nextDueDate: '1 May 2026', nextDueAmount: 28500,
      daysUntilDue: 1, status: 'active',
      agent: { name: 'Alejandro Reyes', initials: 'AR', phone: '+52 55 1234 5678', email: 'areyes@bloki.mx', agency: 'Reyes & Associates' },
    },
    paymentHistory: [
      { id: 'p1', month: 'Abril 2026',    amount: 28500, date: '1 Abr 2026',  status: 'paid', method: 'Tarjeta', ref: 'TXN-2026-04-001' },
      { id: 'p2', month: 'Marzo 2026',   amount: 28500, date: '1 Mar 2026',  status: 'paid', method: 'SPEI',    ref: 'TXN-2026-03-001' },
      { id: 'p3', month: 'Febrero 2026', amount: 28500, date: '3 Feb 2026',  status: 'paid', method: 'OXXO',    ref: 'TXN-2026-02-001' },
      { id: 'p4', month: 'Enero 2026',   amount: 28500, date: '1 Ene 2026',  status: 'paid', method: 'Tarjeta', ref: 'TXN-2026-01-001' },
    ],
    documents: [
      { id: 'd1', name: 'Contrato de arrendamiento',   type: 'PDF', date: '1 Ene 2024', size: '2.4 MB' },
      { id: 'd2', name: 'Inventario del inmueble',     type: 'PDF', date: '1 Ene 2024', size: '1.1 MB' },
      { id: 'd3', name: 'Recibo de depósito',           type: 'PDF', date: '1 Ene 2024', size: '420 KB' },
      { id: 'd4', name: 'Recibo Abril 2026',           type: 'PDF', date: '1 Abr 2026',  size: '180 KB' },
    ],
    incidents: [
      { id: 'inc-001', title: 'Fuga de agua en baño principal', description: 'Tubería con fuga bajo el lavabo. Se detectó el 19 Abr.', type: 'photo', date: '20 Abr 2026', status: 'acknowledged', seenByTenant: true, seenByOwner: true },
      { id: 'inc-002', title: 'Daño en puerta de entrada',       description: 'Chapa con dificultad para abrir, requiere ajuste.', type: 'photo', date: '10 Abr 2026', status: 'pending', seenByTenant: true, seenByOwner: false },
    ],
    chats: [
      { id: 'c1', from: 'agent', name: 'AR', text: '¡Hola Carlos! ¿Todo bien con el departamento?', time: '10:30' },
      { id: 'c2', from: 'tenant', text: 'Hola Alejandro, hay una pequeña fuga en el baño.', time: '10:35' },
      { id: 'c3', from: 'agent', name: 'AR', text: 'Entendido, mando al plomero esta semana. ¿El martes está bien?', time: '10:40' },
    ],
  },
  {
    id: 'prop-002',
    type: 'purchase',
    name: 'Casa Coyoacán',
    badge: 'Propiedad adquirida',
    badgeColor: 'bg-violet-500',
    photos: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
      'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
    ],
    address: 'Av. Universidad 145, Coyoacán, CDMX',
    area: '240 m²', bedrooms: 4, bathrooms: 3, parking: 2,
    amenities: ['Jardín privado', 'Estudio', 'Terraza amplia', 'Seguridad'],
    purchase: {
      date: '15 Mar 2025', price: 4500000, deed: '15 Abr 2025',
      agent: { name: 'María González', initials: 'MG', phone: '+52 55 9876 0001', email: 'mgonzalez@bloki.mx', agency: 'González Propiedades' },
    },
    paymentHistory: [],
    documents: [
      { id: 'd5', name: 'Escritura notarial',      type: 'PDF', date: '15 Abr 2025', size: '5.2 MB' },
      { id: 'd6', name: 'Contrato de compraventa', type: 'PDF', date: '15 Mar 2025', size: '3.1 MB' },
      { id: 'd7', name: 'Certificado de libertad', type: 'PDF', date: '10 Mar 2025', size: '1.8 MB' },
    ],
    incidents: [],
    chats: [
      { id: 'c4', from: 'agent', name: 'MG', text: 'Carlos, su escritura ya está registrada ante el RPP. ¡Felicidades!', time: '9:15' },
      { id: 'c5', from: 'tenant', text: '¡Excelente noticia! Muchas gracias por todo.', time: '9:20' },
      { id: 'c6', from: 'agent', name: 'MG', text: 'Con mucho gusto. Cualquier trámite posterior me avisa 😊', time: '9:22' },
    ],
  },
]

const PAY_METHODS = [
  { id: 'card',   icon: CreditCard,  label: 'Tarjeta',         sub: 'Crédito o débito',       color: 'bg-blue-50 text-blue-600 border-blue-200' },
  { id: 'spei',   icon: Banknote,    label: 'SPEI',            sub: 'Transferencia bancaria',  color: 'bg-green-50 text-green-600 border-green-200' },
  { id: 'oxxo',   icon: QrCode,      label: 'OXXO',            sub: 'Pago en efectivo',        color: 'bg-red-50 text-red-600 border-red-200' },
  { id: 'paypal', icon: Smartphone,  label: 'PayPal / Wallet', sub: 'Pago digital',            color: 'bg-indigo-50 text-indigo-600 border-indigo-200' },
]

const fmt = (n) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(n)

const STATUS_CFG = {
  paid:    { label: 'Pagado',    icon: CheckCircle, cls: 'bg-green-50 text-green-600' },
  pending: { label: 'Pendiente', icon: Clock,       cls: 'bg-amber-50 text-amber-600' },
  overdue: { label: 'Vencido',   icon: AlertCircle, cls: 'bg-red-50 text-red-600' },
}

/* ─── Photo Carousel ──────────────────────────────────────── */
function PhotoCarousel({ photos, badge, badgeColor }) {
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(0)

  const go = (d) => {
    setDir(d)
    setCurrent(c => (c + d + photos.length) % photos.length)
  }
  const goTo = (i) => { setDir(i > current ? 1 : -1); setCurrent(i) }

  const variants = {
    enter: (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
  }

  return (
    <div className="relative h-48 sm:h-56 overflow-hidden rounded-t-2xl select-none">
      <AnimatePresence custom={dir} initial={false}>
        <motion.img
          key={current}
          src={photos[current]}
          alt=""
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: 'tween', duration: 0.32, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      </AnimatePresence>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

      {/* Prev / Next */}
      {photos.length > 1 && (
        <>
          <button onClick={() => go(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors">
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => go(1)} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors">
            <ChevronRight size={16} />
          </button>
        </>
      )}

      {/* Dots */}
      {photos.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 pointer-events-none">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all pointer-events-auto ${i === current ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'}`}
            />
          ))}
        </div>
      )}

      {/* Photo counter */}
      <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/50 text-white text-[10px] font-medium">
        {current + 1}/{photos.length}
      </div>

      {/* Status badge */}
      {badge && (
        <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full ${badgeColor} text-white text-[10px] font-bold`}>
          {badge}
        </div>
      )}
    </div>
  )
}

/* ─── Payment Modal ───────────────────────────────────────── */
function PaymentModal({ onClose, amount, property }) {
  const [step, setStep] = useState('method')
  const [method, setMethod] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' })
  const [showCvv, setShowCvv] = useState(false)

  const speiClabe = '646180157000000001'
  const oxxoRef = 'BLOKI-2026-CR-MAY'

  const handlePay = () => {
    setProcessing(true)
    setTimeout(() => { setProcessing(false); setStep('success') }, 2200)
  }

  const fmtCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  const fmtExpiry = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 4)
    return d.length >= 3 ? d.slice(0, 2) + '/' + d.slice(2) : d
  }

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={processing ? undefined : onClose} />
      <motion.div
        className="fixed inset-0 m-auto z-[71] bg-white rounded-[24px] shadow-float overflow-hidden flex flex-col"
        style={{ width: 'min(480px, calc(100vw - 32px))', maxHeight: 'calc(100vh - 48px)' }}
        initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      >
        {step !== 'success' && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-bloki-border flex-shrink-0">
            <div>
              <h2 className="text-[16px] font-bold text-bloki-text-primary">
                {step === 'method' ? 'Pagar renta' : 'Detalles de pago'}
              </h2>
              <p className="text-[12px] text-bloki-text-tertiary mt-0.5">Mayo 2026 · <span className="font-semibold text-bloki-text-primary">{fmt(amount)}</span></p>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg">
              <X size={15} />
            </button>
          </div>
        )}

        <div className="overflow-y-auto flex-1">
          {step === 'method' && (
            <div className="p-6 space-y-3">
              <p className="text-[12px] text-bloki-text-tertiary font-medium uppercase tracking-wider mb-4">Elige cómo pagar</p>
              {PAY_METHODS.map(m => {
                const Icon = m.icon
                return (
                  <motion.button key={m.id} whileHover={{ x: 2 }}
                    onClick={() => { setMethod(m.id); setStep('form') }}
                    className="w-full flex items-center gap-4 p-4 rounded-2xl border border-bloki-border hover:border-primary-300 hover:bg-primary-50/30 transition-all group text-left"
                  >
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${m.color}`}><Icon size={18} /></div>
                    <div className="flex-1">
                      <p className="text-[14px] font-semibold text-bloki-text-primary">{m.label}</p>
                      <p className="text-[12px] text-bloki-text-tertiary">{m.sub}</p>
                    </div>
                    <ChevronRight size={15} className="text-bloki-text-tertiary group-hover:text-primary transition-colors" />
                  </motion.button>
                )
              })}
              <div className="flex items-center gap-2 mt-4 p-3 rounded-xl bg-bloki-bg">
                <Shield size={13} className="text-green-500 flex-shrink-0" />
                <p className="text-[11px] text-bloki-text-tertiary">Pagos 100% seguros. Tu información está cifrada y protegida.</p>
              </div>
            </div>
          )}

          {step === 'form' && method === 'card' && (
            <div className="p-6 space-y-4">
              <button onClick={() => setStep('method')} className="flex items-center gap-1.5 text-[12px] text-primary font-medium hover:underline mb-2">← Cambiar método</button>
              <div className="bg-primary-50 border border-primary-100 rounded-2xl p-4 flex items-center justify-between mb-4">
                <div>
                  <p className="text-[11px] text-primary font-medium uppercase tracking-wide">Total a pagar</p>
                  <p className="text-[22px] font-black text-bloki-text-primary mt-0.5">{fmt(amount)}</p>
                </div>
                <div className="flex gap-2">
                  {['visa', 'mc', 'amex'].map(b => (
                    <div key={b} className="w-10 h-6 rounded-md bg-white border border-bloki-border flex items-center justify-center">
                      <span className="text-[8px] font-bold text-bloki-text-tertiary uppercase">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">Número de tarjeta</label>
                <div className="relative">
                  <input className="w-full border border-bloki-border rounded-xl px-4 py-3 text-[14px] text-bloki-text-primary focus:outline-none focus:border-primary pr-12 font-mono"
                    placeholder="0000 0000 0000 0000" value={card.number}
                    onChange={e => setCard(p => ({ ...p, number: fmtCard(e.target.value) }))} maxLength={19} />
                  <CreditCard size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">Nombre del titular</label>
                <input className="w-full border border-bloki-border rounded-xl px-4 py-3 text-[14px] text-bloki-text-primary focus:outline-none focus:border-primary uppercase"
                  placeholder="CARLOS RAMÍREZ" value={card.name}
                  onChange={e => setCard(p => ({ ...p, name: e.target.value.toUpperCase() }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">Vencimiento</label>
                  <input className="w-full border border-bloki-border rounded-xl px-4 py-3 text-[14px] text-bloki-text-primary focus:outline-none focus:border-primary font-mono"
                    placeholder="MM/AA" value={card.expiry}
                    onChange={e => setCard(p => ({ ...p, expiry: fmtExpiry(e.target.value) }))} maxLength={5} />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">CVV</label>
                  <div className="relative">
                    <input className="w-full border border-bloki-border rounded-xl px-4 py-3 text-[14px] text-bloki-text-primary focus:outline-none focus:border-primary font-mono pr-10"
                      placeholder="•••" type={showCvv ? 'text' : 'password'} value={card.cvv}
                      onChange={e => setCard(p => ({ ...p, cvv: e.target.value.slice(0, 4) }))} maxLength={4} />
                    <button onClick={() => setShowCvv(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-bloki-text-tertiary">
                      {showCvv ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
              </div>
              <motion.button whileTap={{ scale: 0.98 }} onClick={handlePay}
                disabled={processing || !card.number || !card.name || !card.expiry || !card.cvv}
                className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-[15px] hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {processing ? <><RefreshCw size={16} className="animate-spin" />Procesando…</> : <><Shield size={16} />Pagar {fmt(amount)}</>}
              </motion.button>
            </div>
          )}

          {step === 'form' && method === 'spei' && (
            <div className="p-6 space-y-4">
              <button onClick={() => setStep('method')} className="flex items-center gap-1.5 text-[12px] text-primary font-medium hover:underline mb-2">← Cambiar método</button>
              <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
                <p className="text-[12px] text-green-700 font-medium">Realiza tu transferencia SPEI</p>
                <p className="text-[22px] font-black text-bloki-text-primary mt-1">{fmt(amount)}</p>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Banco destino', value: 'STP (Sistema de Transferencias y Pagos)' },
                  { label: 'CLABE', value: speiClabe, mono: true, copy: true },
                  { label: 'Beneficiario', value: 'BLOKI Inmobiliaria S.A. de C.V.' },
                  { label: 'Concepto', value: `Renta Mayo 2026 — ${TENANT.name}`, mono: true, copy: true },
                  { label: 'Monto exacto', value: fmt(amount), highlight: true },
                ].map(({ label, value, mono, copy, highlight }) => (
                  <div key={label} className={`flex items-center justify-between py-3 px-4 rounded-xl ${highlight ? 'bg-primary-50 border border-primary-100' : 'bg-bloki-bg'}`}>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-bloki-text-tertiary font-medium">{label}</p>
                      <p className={`text-[13px] mt-0.5 break-all ${highlight ? 'text-primary font-bold' : 'text-bloki-text-primary font-medium'} ${mono ? 'font-mono' : ''}`}>{value}</p>
                    </div>
                    {copy && (
                      <button onClick={() => { navigator.clipboard?.writeText(value); toast.success('Copiado') }}
                        className="ml-3 w-7 h-7 rounded-lg bg-white border border-bloki-border flex items-center justify-center text-bloki-text-tertiary hover:text-primary flex-shrink-0">
                        <Copy size={12} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-100">
                <Info size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-amber-700">Tu pago se confirma en <strong>máx. 2 horas hábiles</strong>. Recibirás email de confirmación.</p>
              </div>
              <button onClick={() => { toast.success('¡Listo! Te avisamos cuando llegue el pago.'); onClose() }}
                className="w-full py-3.5 rounded-2xl bg-green-600 text-white font-bold text-[14px] hover:bg-green-700 transition-all mt-2">
                Ya realicé la transferencia
              </button>
            </div>
          )}

          {step === 'form' && method === 'oxxo' && (
            <div className="p-6 space-y-4">
              <button onClick={() => setStep('method')} className="flex items-center gap-1.5 text-[12px] text-primary font-medium hover:underline mb-2">← Cambiar método</button>
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center">
                <p className="text-[12px] text-red-700 font-medium">Paga en cualquier tienda OXXO</p>
                <p className="text-[22px] font-black text-bloki-text-primary mt-1">{fmt(amount)}</p>
              </div>
              <div className="bg-white border border-bloki-border rounded-2xl p-5 flex flex-col items-center gap-3">
                <div className="flex gap-[2px]">
                  {Array.from({ length: 40 }, (_, i) => (
                    <div key={i} className="bg-bloki-text-primary rounded-sm" style={{ width: i % 3 === 0 ? 3 : 1, height: i % 5 === 0 ? 52 : 44 }} />
                  ))}
                </div>
                <p className="font-mono text-[14px] font-bold text-bloki-text-primary tracking-widest">{oxxoRef}</p>
              </div>
              <div className="space-y-2">
                {[
                  { step: '1', text: 'Ve a cualquier tienda OXXO' },
                  { step: '2', text: 'Indica que quieres hacer un pago de servicio' },
                  { step: '3', text: `Proporciona la referencia: ${oxxoRef}` },
                  { step: '4', text: `Paga exactamente ${fmt(amount)} en efectivo` },
                  { step: '5', text: 'Guarda tu ticket como comprobante' },
                ].map(({ step, text }) => (
                  <div key={step} className="flex items-start gap-3 p-3 rounded-xl bg-bloki-bg">
                    <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 text-[11px] font-bold">{step}</div>
                    <p className="text-[13px] text-bloki-text-secondary">{text}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <button onClick={() => { navigator.clipboard?.writeText(oxxoRef); toast.success('Referencia copiada') }}
                  className="flex items-center justify-center gap-2 py-3 rounded-2xl border border-bloki-border text-[13px] font-semibold text-bloki-text-secondary hover:bg-bloki-bg transition-all">
                  <Copy size={14} /> Copiar referencia
                </button>
                <button onClick={() => { toast.success('Referencia enviada a tu correo'); onClose() }}
                  className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-red-600 text-white text-[13px] font-semibold hover:bg-red-700 transition-all">
                  <Mail size={14} /> Enviar por email
                </button>
              </div>
            </div>
          )}

          {step === 'form' && method === 'paypal' && (
            <div className="p-6 space-y-4">
              <button onClick={() => setStep('method')} className="flex items-center gap-1.5 text-[12px] text-primary font-medium hover:underline mb-2">← Cambiar método</button>
              <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 text-center">
                <p className="text-[12px] text-indigo-700 font-medium">Paga con tu cuenta digital</p>
                <p className="text-[22px] font-black text-bloki-text-primary mt-1">{fmt(amount)}</p>
              </div>
              <div className="space-y-3">
                {[
                  { id: 'paypal', label: 'PayPal', desc: 'Paga con tu cuenta PayPal', icon: '🅿' },
                  { id: 'mp', label: 'Mercado Pago', desc: 'Tu billetera digital favorita', icon: '🔵' },
                  { id: 'bbva', label: 'BBVA Wallet', desc: 'Pago desde la app BBVA', icon: '🟡' },
                  { id: 'clip', label: 'CoDi / Clip', desc: 'Pago con QR instantáneo', icon: '📲' },
                ].map(wallet => (
                  <motion.button key={wallet.id} whileTap={{ scale: 0.98 }} onClick={handlePay} disabled={processing}
                    className="w-full flex items-center gap-3 p-4 rounded-2xl border border-bloki-border hover:border-primary-300 hover:bg-primary-50/20 transition-all text-left">
                    <span className="text-2xl">{wallet.icon}</span>
                    <div className="flex-1">
                      <p className="text-[13px] font-semibold text-bloki-text-primary">{wallet.label}</p>
                      <p className="text-[11px] text-bloki-text-tertiary">{wallet.desc}</p>
                    </div>
                    {processing ? <RefreshCw size={14} className="animate-spin text-primary" /> : <ChevronRight size={14} className="text-bloki-text-tertiary" />}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="p-8 flex flex-col items-center text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5">
                <CheckCircle size={40} className="text-green-500" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h3 className="text-[20px] font-black text-bloki-text-primary">¡Pago exitoso!</h3>
                <p className="text-[14px] text-bloki-text-tertiary mt-2 mb-6">Tu renta de mayo ha sido registrada.<br />Recibirás un comprobante en tu correo.</p>
                <div className="bg-bloki-bg rounded-2xl p-4 text-left space-y-2 mb-6">
                  {[
                    { label: 'Monto', value: fmt(amount) },
                    { label: 'Método', value: PAY_METHODS.find(m => m.id === method)?.label },
                    { label: 'Fecha', value: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }) },
                    { label: 'Referencia', value: `TXN-2026-05-${Math.floor(Math.random() * 900) + 100}` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-[12px] text-bloki-text-tertiary">{label}</span>
                      <span className="text-[12px] font-semibold text-bloki-text-primary">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => toast.success('Recibo descargado')}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border border-bloki-border text-[13px] font-semibold text-bloki-text-secondary hover:bg-bloki-bg transition-all">
                    <Download size={14} /> Descargar recibo
                  </button>
                  <button onClick={onClose} className="flex-1 py-3 rounded-2xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-all">Cerrar</button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ─── Upload Incident Modal ───────────────────────────────── */
function UploadIncidentModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({ title: '', description: '', type: 'photo' })
  const [file, setFile] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef(null)

  const handleSubmit = () => {
    if (!form.title.trim() || !form.description.trim()) { toast.error('Completa todos los campos'); return }
    onSubmit({
      id: `inc-${Date.now()}`,
      ...form,
      date: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'pending',
      seenByTenant: true,
      seenByOwner: false,
    })
  }

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[72]"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div className="fixed inset-0 m-auto z-[73] bg-white rounded-[24px] shadow-float overflow-hidden flex flex-col"
        style={{ width: 'min(480px, calc(100vw - 32px))', maxHeight: 'calc(100vh - 48px)' }}
        initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-bloki-border flex-shrink-0">
          <div>
            <h2 className="text-[16px] font-bold text-bloki-text-primary">Reportar incidencia</h2>
            <p className="text-[11px] text-bloki-text-tertiary mt-0.5">Registro inmutable · válido como prueba legal</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg"><X size={15} /></button>
        </div>

        <div className="overflow-y-auto flex-1 p-6 space-y-4">
          <div>
            <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">Título del problema *</label>
            <input className="bloki-input w-full" placeholder="ej. Fuga de agua en cocina" value={form.title}
              onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">Descripción detallada *</label>
            <textarea className="bloki-input w-full resize-none" rows={3} placeholder="Describe el problema con el mayor detalle posible..."
              value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">Tipo de evidencia</label>
            <div className="grid grid-cols-2 gap-2">
              {[{ id: 'photo', label: 'Fotografía', icon: Camera }, { id: 'video', label: 'Video', icon: Play }].map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setForm(p => ({ ...p, type: id }))}
                  className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${form.type === id ? 'border-primary bg-primary-50 text-primary' : 'border-bloki-border text-bloki-text-secondary hover:bg-bloki-bg'}`}>
                  <Icon size={14} /><span className="text-[13px] font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider block mb-1.5">Archivo de evidencia</label>
            <div
              onClick={() => fileRef.current?.click()}
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) setFile(f) }}
              className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${dragOver ? 'border-primary bg-primary-50' : file ? 'border-green-400 bg-green-50' : 'border-bloki-border hover:border-primary-300 hover:bg-bloki-bg'}`}
            >
              {file ? (
                <div className="flex flex-col items-center gap-2">
                  <CheckCircle size={24} className="text-green-500" />
                  <p className="text-[13px] font-medium text-green-700">{file.name}</p>
                  <p className="text-[11px] text-bloki-text-tertiary">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Upload size={24} className="text-bloki-text-tertiary" />
                  <p className="text-[13px] text-bloki-text-secondary">Arrastra o haz clic para subir</p>
                  <p className="text-[11px] text-bloki-text-tertiary">JPG, PNG, MP4 · máx. 50 MB</p>
                </div>
              )}
              <input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={e => { if (e.target.files[0]) setFile(e.target.files[0]) }} />
            </div>
          </div>
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-100">
            <Lock size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-amber-700 leading-relaxed">
              <strong>Registro legal inmutable:</strong> Una vez enviada, esta incidencia no puede modificarse ni eliminarse. Tanto tú como el arrendador serán notificados. El registro incluye metadatos de fecha, hora e IP.
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-bloki-border flex justify-between items-center flex-shrink-0">
          <button onClick={onClose} className="px-4 py-2.5 rounded-xl border border-bloki-border text-[13px] text-bloki-text-secondary hover:bg-bloki-bg transition-all">Cancelar</button>
          <button onClick={handleSubmit} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-all">
            <Shield size={13} /> Registrar incidencia
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ─── Mini Chat ───────────────────────────────────────────── */
function MiniChat({ agent, initialMessages }) {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = () => {
    if (!input.trim()) return
    const time = new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
    setMessages(prev => [...prev, { id: `cm${Date.now()}`, from: 'tenant', text: input, time }])
    setInput('')
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: `cm${Date.now() + 1}`, from: 'agent', name: agent.initials,
        text: 'Recibido, te respondo en breve 👍', time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
      }])
    }, 1500)
  }

  return (
    <div className="flex flex-col h-full min-h-[360px]">
      {/* Agent header */}
      <div className="flex items-center gap-3 p-4 bg-bloki-bg border-b border-bloki-border flex-shrink-0">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-[13px] flex-shrink-0">
          {agent.initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-semibold text-bloki-text-primary">{agent.name}</p>
          <p className="text-[11px] text-bloki-text-tertiary">{agent.agency}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="text-[11px] text-bloki-text-tertiary">En línea</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map(msg => (
          <motion.div key={msg.id} className={`flex ${msg.from === 'tenant' ? 'justify-end' : 'justify-start gap-2'}`}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            {msg.from === 'agent' && (
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0 mt-0.5">
                {msg.name}
              </div>
            )}
            <div className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${msg.from === 'tenant' ? 'bg-primary text-white rounded-br-sm' : 'bg-bloki-bg text-bloki-text-primary rounded-bl-sm'}`}>
              {msg.text}
              <p className={`text-[9px] mt-1 ${msg.from === 'tenant' ? 'text-white/60' : 'text-bloki-text-tertiary'}`}>{msg.time}</p>
            </div>
          </motion.div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-bloki-border flex-shrink-0">
        <div className="flex items-center gap-2 bg-bloki-bg rounded-2xl px-4 py-2.5 border border-bloki-border focus-within:border-primary-200 focus-within:bg-white transition-all">
          <input
            className="flex-1 bg-transparent text-[13px] text-bloki-text-primary placeholder:text-bloki-text-tertiary outline-none"
            placeholder="Escribe un mensaje..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
          />
          <motion.button whileTap={{ scale: 0.95 }} onClick={send}
            className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center flex-shrink-0">
            <Send size={13} />
          </motion.button>
        </div>
      </div>
    </div>
  )
}

/* ─── Main Page ─────────────────────────────────────────────── */
export default function TenantPortalPage() {
  const [filter, setFilter] = useState('all')  // all | rental | purchase
  const [selectedId, setSelectedId] = useState(TENANT_PROPERTIES[0].id)
  const [activeTab, setActiveTab] = useState('overview')
  const [showPay, setShowPay] = useState(false)
  const [showAllHistory, setShowAllHistory] = useState(false)
  const [showUpload, setShowUpload] = useState(false)

  const filtered = TENANT_PROPERTIES.filter(p => filter === 'all' || p.type === filter)
  const property = filtered.find(p => p.id === selectedId) || filtered[0]
  const agent = property?.lease?.agent || property?.purchase?.agent

  // If filter changes and selected property not in filtered, select first
  useEffect(() => {
    if (filtered.length && !filtered.find(p => p.id === selectedId)) {
      setSelectedId(filtered[0].id)
      setActiveTab('overview')
    }
  }, [filter])

  const [incidentsByProp, setIncidentsByProp] = useState(() => {
    return Object.fromEntries(TENANT_PROPERTIES.map(p => [p.id, p.incidents]))
  })
  const [chatsByProp, setChatsByProp] = useState(() => {
    return Object.fromEntries(TENANT_PROPERTIES.map(p => [p.id, p.chats]))
  })

  const incidents = incidentsByProp[property?.id] || []
  const chats = chatsByProp[property?.id] || []

  const addIncident = (incident) => {
    setIncidentsByProp(prev => ({ ...prev, [property.id]: [incident, ...(prev[property.id] || [])] }))
    setShowUpload(false)
    toast.success('Incidencia registrada y enviada al arrendador.')
  }

  const isRental = property?.type === 'rental'
  const daysLeft = property?.lease?.daysUntilDue ?? 0
  const isUrgent = isRental && daysLeft <= 3

  const TABS = [
    { id: 'overview',   label: 'Inicio',       icon: Home },
    ...(isRental ? [{ id: 'payments', label: 'Pagos', icon: CreditCard }] : []),
    { id: 'incidents',  label: 'Incidencias',  icon: Camera },
    { id: 'chat',       label: 'Chat',         icon: MessageCircle },
    { id: 'documents',  label: 'Documentos',   icon: FileText },
  ]

  if (!property) return null

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5">

      {/* ── Greeting ── */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] sm:text-[26px] font-black text-bloki-text-primary leading-tight">
            Hola, {TENANT.name.split(' ')[0]} 👋
          </h1>
          <p className="text-[14px] text-bloki-text-tertiary mt-1">
            {TENANT_PROPERTIES.length > 1 ? `Tienes ${TENANT_PROPERTIES.length} propiedades registradas` : 'Aquí está el resumen de tu arrendamiento.'}
          </p>
        </div>
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-[14px]">
          {TENANT.avatar}
        </div>
      </div>

      {/* ── Filter tabs ── */}
      <div className="flex items-center gap-2">
        {[
          { id: 'all',      label: 'Todas',       icon: Building2 },
          { id: 'rental',   label: 'Mis arriendos', icon: Key },
          { id: 'purchase', label: 'Mis compras',   icon: Tag },
        ].map(tab => {
          const Icon = tab.icon
          const count = tab.id === 'all' ? TENANT_PROPERTIES.length : TENANT_PROPERTIES.filter(p => p.type === tab.id).length
          if (count === 0) return null
          return (
            <button key={tab.id} onClick={() => setFilter(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-all ${filter === tab.id ? 'bg-primary text-white shadow-sm' : 'bg-white border border-bloki-border text-bloki-text-secondary hover:bg-bloki-bg'}`}>
              <Icon size={13} />
              {tab.label}
              <span className={`text-[11px] px-1.5 py-0.5 rounded-full ${filter === tab.id ? 'bg-white/20 text-white' : 'bg-bloki-bg text-bloki-text-tertiary'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      {/* ── Property Selector (if multiple) ── */}
      {filtered.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
          {filtered.map(p => (
            <motion.button key={p.id} whileHover={{ y: -2 }}
              onClick={() => { setSelectedId(p.id); setActiveTab('overview') }}
              className={`flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-2xl border-2 text-left transition-all ${selectedId === p.id ? 'border-primary bg-primary-50' : 'border-bloki-border bg-white hover:border-bloki-border-md'}`}
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                <img src={p.photos[0]} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <p className={`text-[13px] font-semibold truncate max-w-[160px] ${selectedId === p.id ? 'text-primary' : 'text-bloki-text-primary'}`}>{p.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${p.badgeColor}`} />
                  <p className="text-[11px] text-bloki-text-tertiary">{p.badge}</p>
                </div>
              </div>
              {selectedId === p.id && <CheckCircle size={14} className="text-primary flex-shrink-0" />}
            </motion.button>
          ))}
        </div>
      )}

      {/* ── Urgent payment banner (rental only) ── */}
      {isRental && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 ${isUrgent ? 'bg-primary text-white' : 'bg-white border border-bloki-border'}`}
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${isUrgent ? 'bg-white/20' : 'bg-primary-50'}`}>
            <Receipt size={22} className={isUrgent ? 'text-white' : 'text-primary'} />
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-[12px] font-semibold uppercase tracking-wide ${isUrgent ? 'text-white/80' : 'text-bloki-text-tertiary'}`}>Próximo pago</p>
            <p className={`text-[20px] sm:text-[24px] font-black mt-0.5 ${isUrgent ? 'text-white' : 'text-bloki-text-primary'}`}>
              {fmt(property.lease.nextDueAmount)}
            </p>
            <p className={`text-[13px] mt-0.5 ${isUrgent ? 'text-white/80' : 'text-bloki-text-tertiary'}`}>
              Vence el {property.lease.nextDueDate}
              {daysLeft === 0 && <span className="ml-2 font-bold">— ¡Hoy!</span>}
              {daysLeft === 1 && <span className="ml-2 font-bold">— Mañana</span>}
              {daysLeft > 1 && <span className="ml-2">· En {daysLeft} días</span>}
            </p>
          </div>
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowPay(true)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-[14px] transition-all flex-shrink-0 ${isUrgent ? 'bg-white text-primary hover:bg-white/90' : 'bg-primary text-white hover:bg-primary/90'}`}>
            <CreditCard size={16} />Pagar ahora<ArrowRight size={14} />
          </motion.button>
        </motion.div>
      )}

      {/* ── Property card with carousel ── */}
      <div className="bg-white rounded-2xl border border-bloki-border overflow-hidden">
        <PhotoCarousel photos={property.photos} badge={property.badge} badgeColor={property.badgeColor} />
        <div className="p-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h2 className="text-[16px] font-bold text-bloki-text-primary">{property.name}</h2>
              <div className="flex items-center gap-1.5 mt-1">
                <MapPin size={11} className="text-bloki-text-tertiary" />
                <p className="text-[12px] text-bloki-text-tertiary">{property.address}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: 'Área', value: property.area },
              { label: 'Recámaras', value: property.bedrooms },
              { label: 'Baños', value: property.bathrooms },
            ].map(({ label, value }) => (
              <div key={label} className="text-center bg-bloki-bg rounded-xl py-2.5">
                <p className="text-[16px] font-black text-bloki-text-primary">{value}</p>
                <p className="text-[10px] text-bloki-text-tertiary">{label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {property.amenities.map(a => (
              <span key={a} className="px-2.5 py-1 rounded-full bg-primary-50 text-primary text-[11px] font-medium">{a}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Inner tabs ── */}
      <div className="flex gap-1 bg-white rounded-2xl border border-bloki-border p-1.5 overflow-x-auto">
        {TABS.map(tab => {
          const Icon = tab.icon
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-primary text-white shadow-sm' : 'text-bloki-text-secondary hover:bg-bloki-bg'}`}>
              <Icon size={13} />{tab.label}
            </button>
          )
        })}
      </div>

      {/* ── Tab content ── */}
      <AnimatePresence mode="wait">
        <motion.div key={`${selectedId}-${activeTab}`}
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}>

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 space-y-5">
                {/* Contract details */}
                <div className="bg-white rounded-2xl border border-bloki-border p-5">
                  <p className="text-[13px] font-bold text-bloki-text-primary mb-4">
                    {isRental ? 'Detalles del contrato' : 'Detalles de la propiedad'}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {(isRental ? [
                      { label: 'Renta mensual', value: fmt(property.lease.monthlyRent), icon: Banknote, color: 'text-primary' },
                      { label: 'Inicio contrato', value: property.lease.start, icon: Calendar, color: 'text-bloki-text-secondary' },
                      { label: 'Fin contrato', value: property.lease.end, icon: Calendar, color: 'text-bloki-text-secondary' },
                      { label: 'Estatus', value: 'Activo', icon: CheckCircle, color: 'text-green-500' },
                    ] : [
                      { label: 'Precio de compra', value: fmt(property.purchase.price), icon: Banknote, color: 'text-primary' },
                      { label: 'Fecha de compra', value: property.purchase.date, icon: Calendar, color: 'text-bloki-text-secondary' },
                      { label: 'Escritura', value: property.purchase.deed, icon: FileText, color: 'text-bloki-text-secondary' },
                      { label: 'Estatus', value: 'Escriturado', icon: CheckCircle, color: 'text-green-500' },
                    ]).map(({ label, value, icon: Icon, color }) => (
                      <div key={label} className="bg-bloki-bg rounded-xl p-3 flex items-start gap-2.5">
                        <Icon size={14} className={`${color} flex-shrink-0 mt-0.5`} />
                        <div>
                          <p className="text-[10px] text-bloki-text-tertiary">{label}</p>
                          <p className="text-[13px] font-bold text-bloki-text-primary">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment history preview (rental only) */}
                {isRental && property.paymentHistory.length > 0 && (
                  <div className="bg-white rounded-2xl border border-bloki-border p-5">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[13px] font-bold text-bloki-text-primary">Historial de pagos</p>
                      <button onClick={() => setActiveTab('payments')} className="text-[11px] text-primary font-semibold hover:underline flex items-center gap-1">
                        Ver todos <ChevronRight size={12} />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {property.paymentHistory.slice(0, 3).map((p, i) => {
                        const cfg = STATUS_CFG[p.status]; const StatusIcon = cfg.icon
                        return (
                          <motion.div key={p.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-bloki-bg transition-colors">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${cfg.cls} flex-shrink-0`}><StatusIcon size={14} /></div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[13px] font-semibold text-bloki-text-primary">{p.month}</p>
                              <p className="text-[11px] text-bloki-text-tertiary">{p.date} · {p.method}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-[13px] font-bold text-bloki-text-primary">{fmt(p.amount)}</p>
                              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${cfg.cls}`}>{cfg.label}</span>
                            </div>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Agent card */}
              <div className="space-y-5">
                <div className="bg-white rounded-2xl border border-bloki-border p-5">
                  <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">
                    {isRental ? 'Tu agente' : 'Agente de venta'}
                  </p>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-[14px] flex-shrink-0">{agent.initials}</div>
                    <div>
                      <p className="text-[14px] font-bold text-bloki-text-primary">{agent.name}</p>
                      <p className="text-[11px] text-bloki-text-tertiary">{agent.agency}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <a href={`tel:${agent.phone}`} className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-bloki-bg transition-colors group">
                      <Phone size={13} className="text-primary" />
                      <span className="text-[12px] text-bloki-text-secondary group-hover:text-primary transition-colors">{agent.phone}</span>
                    </a>
                    <a href={`mailto:${agent.email}`} className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-bloki-bg transition-colors group">
                      <Mail size={13} className="text-primary" />
                      <span className="text-[12px] text-bloki-text-secondary group-hover:text-primary transition-colors">{agent.email}</span>
                    </a>
                  </div>
                  <button onClick={() => setActiveTab('chat')}
                    className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary-50 text-primary text-[12px] font-semibold hover:bg-primary-100 transition-all">
                    <MessageCircle size={13} /> Enviar mensaje
                  </button>
                </div>

                {/* Summary stats (rental) */}
                {isRental && (
                  <div className="bg-white rounded-2xl border border-bloki-border p-5">
                    <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Resumen 2026</p>
                    <div className="space-y-2">
                      {[
                        { label: 'Pagos realizados', value: `${property.paymentHistory.length} de ${property.paymentHistory.length + 1}`, icon: CheckCircle, color: 'text-green-500' },
                        { label: 'Total pagado', value: fmt(property.paymentHistory.reduce((a, p) => a + p.amount, 0)), icon: TrendingDown, color: 'text-primary' },
                        { label: 'Próximo pago', value: fmt(property.lease.nextDueAmount), icon: Clock, color: 'text-amber-500' },
                      ].map(({ label, value, icon: Icon, color }) => (
                        <div key={label} className="flex items-center justify-between py-2 border-b border-bloki-border last:border-0">
                          <div className="flex items-center gap-2"><Icon size={12} className={color} /><span className="text-[12px] text-bloki-text-tertiary">{label}</span></div>
                          <span className="text-[12px] font-bold text-bloki-text-primary">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PAYMENTS */}
          {activeTab === 'payments' && isRental && (
            <div className="bg-white rounded-2xl border border-bloki-border overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-bloki-border">
                <div>
                  <p className="text-[14px] font-bold text-bloki-text-primary">Historial completo de pagos</p>
                  <p className="text-[12px] text-bloki-text-tertiary mt-0.5">{property.paymentHistory.length} pagos registrados</p>
                </div>
                <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowPay(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-all">
                  <CreditCard size={14} /> Pagar renta
                </motion.button>
              </div>
              <div className="divide-y divide-bloki-border">
                {property.paymentHistory.map((p, i) => {
                  const cfg = STATUS_CFG[p.status]; const StatusIcon = cfg.icon
                  return (
                    <motion.div key={p.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-bloki-bg transition-colors">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${cfg.cls} flex-shrink-0`}><StatusIcon size={15} /></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-semibold text-bloki-text-primary">{p.month}</p>
                        <p className="text-[11px] text-bloki-text-tertiary">{p.date} · {p.method} · {p.ref}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-[14px] font-bold text-bloki-text-primary">{fmt(p.amount)}</p>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${cfg.cls}`}>{cfg.label}</span>
                      </div>
                      <button onClick={() => toast.success(`Descargando recibo de ${p.month}…`)}
                        className="w-8 h-8 rounded-xl border border-bloki-border flex items-center justify-center text-bloki-text-tertiary hover:text-primary hover:border-primary-200 transition-all flex-shrink-0">
                        <Download size={13} />
                      </button>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}

          {/* INCIDENTS */}
          {activeTab === 'incidents' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-bold text-bloki-text-primary">Registro de incidencias</p>
                  <p className="text-[12px] text-bloki-text-tertiary mt-0.5">Registro inmutable · válido como prueba legal</p>
                </div>
                <button onClick={() => setShowUpload(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary/90 transition-all">
                  <Plus size={14} /> Reportar
                </button>
              </div>

              {incidents.length === 0 ? (
                <div className="bg-white rounded-2xl border border-bloki-border py-14 text-center">
                  <Shield size={32} className="mx-auto text-bloki-text-tertiary mb-3 opacity-50" />
                  <p className="text-[14px] font-semibold text-bloki-text-secondary">Sin incidencias registradas</p>
                  <p className="text-[12px] text-bloki-text-tertiary mt-1">¡Todo en orden en esta propiedad!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {incidents.map((inc, i) => (
                    <motion.div key={inc.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      className="bg-white rounded-2xl border border-bloki-border p-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${inc.type === 'video' ? 'bg-violet-50' : 'bg-blue-50'}`}>
                          {inc.type === 'video' ? <Play size={16} className="text-violet-500" /> : <Camera size={16} className="text-blue-500" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-semibold text-bloki-text-primary">{inc.title}</p>
                          <p className="text-[12px] text-bloki-text-tertiary mt-0.5 leading-relaxed">{inc.description}</p>
                          <p className="text-[11px] text-bloki-text-tertiary mt-1.5">{inc.date}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-bloki-bg text-bloki-text-tertiary text-[9px] font-medium">
                            <Lock size={8} /> Legal
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 text-[10px] font-medium text-green-600">
                              <Eye size={10} /> Tú
                            </div>
                            <div className={`flex items-center gap-1 text-[10px] font-medium ${inc.seenByOwner ? 'text-green-600' : 'text-amber-500'}`}>
                              {inc.seenByOwner ? <Eye size={10} /> : <EyeOff size={10} />} Dueño
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-bloki-border flex items-center justify-between">
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${inc.status === 'acknowledged' ? 'bg-green-50 text-green-600' : inc.status === 'resolved' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
                          {inc.status === 'acknowledged' ? '✓ Reconocido' : inc.status === 'resolved' ? '✓ Resuelto' : '⏳ Pendiente'}
                        </span>
                        <p className="text-[10px] text-bloki-text-tertiary font-mono">Ref. {inc.id}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* CHAT */}
          {activeTab === 'chat' && agent && (
            <div className="bg-white rounded-2xl border border-bloki-border overflow-hidden">
              <MiniChat
                agent={agent}
                initialMessages={chats}
              />
            </div>
          )}

          {/* DOCUMENTS */}
          {activeTab === 'documents' && (
            <div className="bg-white rounded-2xl border border-bloki-border overflow-hidden">
              <div className="px-5 py-4 border-b border-bloki-border">
                <p className="text-[14px] font-bold text-bloki-text-primary">Documentos</p>
                <p className="text-[12px] text-bloki-text-tertiary mt-0.5">{property.documents.length} archivos disponibles</p>
              </div>
              <div className="divide-y divide-bloki-border">
                {property.documents.map((doc, i) => (
                  <motion.div key={doc.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-bloki-bg transition-colors">
                    <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                      <FileText size={15} className="text-red-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-bloki-text-primary truncate">{doc.name}</p>
                      <p className="text-[11px] text-bloki-text-tertiary">{doc.date} · {doc.size}</p>
                    </div>
                    <button onClick={() => toast.success(`Descargando ${doc.name}…`)}
                      className="w-8 h-8 rounded-xl border border-bloki-border flex items-center justify-center text-bloki-text-tertiary hover:text-primary hover:border-primary-200 transition-all flex-shrink-0">
                      <Download size={13} />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ── Modals ── */}
      {showPay && isRental && <PaymentModal onClose={() => setShowPay(false)} amount={property.lease.nextDueAmount} property={property} />}

      {showUpload && (
        <UploadIncidentModal onClose={() => setShowUpload(false)} onSubmit={addIncident} />
      )}
    </div>
  )
}
