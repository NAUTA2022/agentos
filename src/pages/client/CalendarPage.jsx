import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Plus, Clock, User, Calendar, TrendingUp, Target, CheckCircle2, Trash2, X, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { useAppStore } from '@/stores/appStore'

const DAYS_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const EVENT_TYPES = {
  visit:    { color: '#FF5A1F', bg: '#FFF1EC', label: 'Visit' },
  contract: { color: '#10B981', bg: '#ECFDF5', label: 'Contract' },
  call:     { color: '#7C6CFF', bg: '#F3F2FF', label: 'Call' },
  internal: { color: '#6B7280', bg: '#F3F4F6', label: 'Meeting' },
  other:    { color: '#F59E0B', bg: '#FFFBEB', label: 'Other' },
}

const TODAY_SCHEDULE = [
  { time: '08:00', duration: 60, title: 'Property Visit — Penthouse 42A', type: 'visit', client: 'Roberto Mendoza', room: '42A' },
  { time: '09:30', duration: 45, title: 'Contract Review', type: 'contract', client: 'Isabella Vargas', room: 'Office' },
  { time: '10:30', duration: 30, title: 'Sales Team Standup', type: 'internal', client: null, room: 'Zoom' },
  { time: '11:15', duration: 60, title: 'Property Tour — Villa Los Pinos', type: 'visit', client: 'Carmen Elizondo', room: 'Lomas' },
  { time: '13:00', duration: 45, title: 'Client Call — Miguel Ángel', type: 'call', client: 'Miguel Ángel Castro', room: '128' },
  { time: '14:30', duration: 60, title: 'Lease Signing', type: 'contract', client: 'Ana Torres', room: 'Office' },
]

/* ─── Add Event Modal ──────────────────────────────── */
function AddEventModal({ open, onClose, prefillDay }) {
  const { addCalendarEvent } = useAppStore()
  const [form, setForm] = useState({ title: '', day: prefillDay || '', time: '', client: '', type: 'visit' })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.title || !form.day) { toast.error('Title and day are required'); return }
    addCalendarEvent({
      title: form.title,
      day: Number(form.day),
      time: form.time || '09:00',
      client: form.client || null,
      type: form.type,
      color: EVENT_TYPES[form.type]?.color || EVENT_TYPES.other.color,
    })
    toast.success('Event added!')
    setForm({ title: '', day: '', time: '', client: '', type: 'visit' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Event" subtitle="Add to your calendar"
      footer={<div className="flex justify-between"><Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button><Button variant="primary" size="sm" onClick={handleSubmit}>Add Event</Button></div>}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Event Title *</label>
          <input className="bloki-input w-full" placeholder="e.g. Property Visit — Penthouse 42A" value={form.title} onChange={e => upd('title', e.target.value)} autoFocus />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Type</label>
          <div className="grid grid-cols-5 gap-2">
            {Object.entries(EVENT_TYPES).map(([type, cfg]) => (
              <button key={type}
                onClick={() => upd('type', type)}
                className={`py-2 rounded-xl text-[11px] font-semibold capitalize transition-all ${form.type === type ? 'text-white shadow-sm' : 'bg-bloki-bg text-bloki-text-secondary hover:bg-bloki-border'}`}
                style={form.type === type ? { background: cfg.color } : {}}
              >{cfg.label}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Day *</label>
            <input className="bloki-input w-full" type="number" min="1" max="30" placeholder="16" value={form.day} onChange={e => upd('day', e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Time</label>
            <input className="bloki-input w-full" type="time" value={form.time} onChange={e => upd('time', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Client (optional)</label>
          <input className="bloki-input w-full" placeholder="e.g. Roberto Mendoza" value={form.client} onChange={e => upd('client', e.target.value)} />
        </div>
      </div>
    </Modal>
  )
}

/* ─── Event Detail Modal ───────────────────────────── */
function EventDetailModal({ event, onClose }) {
  const { deleteCalendarEvent } = useAppStore()
  if (!event) return null
  const cfg = EVENT_TYPES[event.type] || EVENT_TYPES.other
  return (
    <Modal open={!!event} onClose={onClose} title="Event Details" size="sm"
      footer={
        <div className="flex justify-between">
          <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50"
            onClick={() => { deleteCalendarEvent(event.id); toast.success('Event deleted'); onClose() }}>
            <Trash2 size={13} className="mr-1" />Delete
          </Button>
          <Button variant="primary" size="sm" onClick={onClose}>Close</Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-3 h-3 rounded-full mt-1.5 flex-shrink-0" style={{ background: cfg.color }} />
          <div>
            <h3 className="text-[16px] font-semibold text-bloki-text-primary">{event.title}</h3>
            <span className="inline-block mt-1 px-2 py-0.5 rounded-pill text-[11px] font-medium capitalize"
              style={{ background: cfg.bg, color: cfg.color }}>{cfg.label}</span>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-bloki-bg space-y-2.5">
          <div className="flex items-center gap-2.5 text-[13px] text-bloki-text-secondary">
            <Clock size={14} className="text-bloki-text-tertiary" />
            November {event.day}, 2024 · {event.time}
          </div>
          {event.client && (
            <div className="flex items-center gap-2.5 text-[13px] text-bloki-text-secondary">
              <User size={14} className="text-bloki-text-tertiary" />
              {event.client}
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}

/* ─── Stats Gauge ──────────────────────────────────── */
function MiniGauge({ value, max, label }) {
  const pct = Math.min(value / max, 1)
  const r = 40, cx = 60, cy = 55
  const circ = Math.PI * r
  const filled = pct * circ
  const path = `M ${cx - r},${cy} A ${r},${r} 0 0 1 ${cx + r},${cy}`
  return (
    <div className="text-center">
      <svg viewBox="0 0 120 65" className="w-full max-w-[130px] mx-auto">
        <defs>
          <linearGradient id="miniGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF5A1F" />
            <stop offset="100%" stopColor="#7C6CFF" />
          </linearGradient>
        </defs>
        <path d={path} fill="none" stroke="#F1F5F9" strokeWidth="10" strokeLinecap="round" />
        <motion.path d={path} fill="none" stroke="url(#miniGrad)" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${filled} ${circ}`}
          initial={{ strokeDasharray: `0 ${circ}` }}
          animate={{ strokeDasharray: `${filled} ${circ}` }}
          transition={{ duration: 1.0, ease: 'easeOut', delay: 0.3 }}
        />
        <text x={cx} y={cx - 8} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0F0F0E">{value}</text>
      </svg>
      <p className="text-[11px] text-bloki-text-tertiary -mt-1">{label}</p>
    </div>
  )
}

/* ─── Main Page ─────────────────────────────────────── */
export default function CalendarPage() {
  const { calendarEvents } = useAppStore()
  const [month] = useState(new Date(2024, 10))
  const [showAdd, setShowAdd] = useState(false)
  const [prefillDay, setPrefillDay] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [showAllUpcoming, setShowAllUpcoming] = useState(false)
  const [dayEventsModal, setDayEventsModal] = useState(null) // { day, events }
  const today = 15

  const firstDay = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7 // Mon=0
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()

  const openAddEvent = (day = null) => {
    setPrefillDay(day)
    setShowAdd(true)
  }

  const visitsToday = TODAY_SCHEDULE.filter(e => e.type === 'visit').length
  const callsToday = TODAY_SCHEDULE.filter(e => e.type === 'call').length
  const eventsCount = calendarEvents.length

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-5 h-[calc(100vh-80px)] min-h-0">

      {/* ── Col 1: Today's timetable ── */}
      <div className="hidden xl:flex flex-col w-72 flex-shrink-0 bg-white rounded-2xl border border-bloki-border overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-bloki-border flex items-center justify-between flex-shrink-0">
          <div>
            <p className="text-[15px] font-bold text-bloki-text-primary">Today's Schedule</p>
            <p className="text-[12px] text-bloki-text-tertiary mt-0.5">Monday, Nov 15</p>
          </div>
          <div className="flex items-center gap-1">
            <button className="w-7 h-7 rounded-lg hover:bg-bloki-bg flex items-center justify-center text-bloki-text-tertiary transition-colors">
              <ChevronLeft size={14} />
            </button>
            <button className="w-7 h-7 rounded-lg hover:bg-bloki-bg flex items-center justify-center text-bloki-text-tertiary transition-colors">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {TODAY_SCHEDULE.map((evt, i) => {
            const cfg = EVENT_TYPES[evt.type] || EVENT_TYPES.other
            return (
              <motion.div
                key={i}
                className="flex gap-3 cursor-pointer group"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => toast(`${evt.title} — ${evt.time}`)}
              >
                {/* Time label */}
                <div className="w-10 flex-shrink-0 pt-0.5">
                  <span className="text-[11px] text-bloki-text-tertiary font-mono">{evt.time}</span>
                </div>
                {/* Event block */}
                <div className="flex-1 rounded-xl px-3 py-2.5 group-hover:opacity-90 transition-opacity"
                  style={{ background: cfg.bg, borderLeft: `3px solid ${cfg.color}` }}>
                  <p className="text-[12px] font-semibold leading-snug" style={{ color: cfg.color }}>{evt.title}</p>
                  {evt.client && (
                    <p className="text-[11px] text-bloki-text-tertiary mt-0.5 flex items-center gap-1">
                      <User size={9} />{evt.client}
                    </p>
                  )}
                  <p className="text-[10px] font-medium mt-0.5" style={{ color: cfg.color + 'aa' }}>{evt.room}</p>
                </div>
              </motion.div>
            )
          })}
          <button
            onClick={() => openAddEvent()}
            className="w-full mt-2 py-2.5 rounded-xl border-2 border-dashed border-bloki-border text-[12px] text-bloki-text-tertiary hover:border-primary-200 hover:text-primary hover:bg-primary-50/40 transition-all flex items-center justify-center gap-1.5"
          >
            <Plus size={13} /> Add event
          </button>
        </div>
      </div>

      {/* ── Col 2: Monthly calendar ── */}
      <div className="flex-1 min-w-0 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
          <div>
            <h1 className="text-[20px] font-bold font-heading text-bloki-text-primary">November 2024</h1>
            <p className="text-[13px] text-bloki-text-tertiary mt-0.5">{eventsCount} events scheduled</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-white border border-bloki-border rounded-xl overflow-hidden">
              <button onClick={() => toast('Previous month')} className="w-9 h-9 flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
                <ChevronLeft size={15} />
              </button>
              <span className="px-2 text-[13px] font-medium text-bloki-text-secondary">Nov</span>
              <button onClick={() => toast('Next month')} className="w-9 h-9 flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-colors">
                <ChevronRight size={15} />
              </button>
            </div>
            <button
              onClick={() => openAddEvent()}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary-600 transition-colors"
            >
              <Plus size={14} /> New
            </button>
          </div>
        </div>

        {/* Calendar card */}
        <div className="bg-white rounded-2xl border border-bloki-border flex-1 overflow-hidden flex flex-col">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-bloki-border flex-shrink-0">
            {DAYS_SHORT.map(d => (
              <div key={d} className="text-center py-3 text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-widest">{d}</div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7 flex-1 auto-rows-fr">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`e${i}`} className="border-r border-b border-bloki-border/50 bg-bloki-bg/30" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const dayEvents = calendarEvents.filter(e => e.day === day)
              const isToday = day === today
              const isWeekend = ((firstDay + i) % 7) >= 5

              return (
                <motion.div
                  key={day}
                  className={`border-r border-b border-bloki-border/50 p-1.5 cursor-pointer transition-colors group min-h-[70px] ${isToday ? 'bg-primary-50/60' : isWeekend ? 'bg-bloki-bg/30' : 'hover:bg-bloki-bg/40'}`}
                  onClick={() => {
                    if (dayEvents.length === 0) openAddEvent(day)
                  }}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-semibold mb-1 transition-all ${isToday ? 'bg-primary text-white' : 'text-bloki-text-secondary group-hover:bg-white group-hover:shadow-soft'}`}>
                    {day}
                  </div>
                  {dayEvents.slice(0, 2).map(e => {
                    const cfg = EVENT_TYPES[e.type] || EVENT_TYPES.other
                    return (
                      <div
                        key={e.id}
                        className="rounded-md px-1.5 py-0.5 text-[9px] font-semibold truncate mb-0.5 cursor-pointer hover:opacity-80 transition-opacity leading-tight"
                        style={{ background: cfg.color, color: '#fff' }}
                        onClick={ev => { ev.stopPropagation(); setSelectedEvent(e) }}
                      >
                        {e.title}
                      </div>
                    )
                  })}
                  {dayEvents.length > 2 && (
                    <button
                      className="text-[9px] text-primary font-semibold hover:underline"
                      onClick={ev => { ev.stopPropagation(); setDayEventsModal({ day, events: dayEvents }) }}
                    >
                      +{dayEvents.length - 2} more
                    </button>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-5 mt-3 flex-shrink-0">
          {Object.entries(EVENT_TYPES).map(([type, cfg]) => (
            <div key={type} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: cfg.color }} />
              <span className="text-[11px] text-bloki-text-tertiary">{cfg.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Col 3: Stats panel ── */}
      <div className="hidden xl:flex flex-col w-60 flex-shrink-0 space-y-4">
        {/* Profile card */}
        <div className="bg-white rounded-2xl border border-bloki-border p-5 text-center">
          <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[18px] font-bold mx-auto mb-2">A</div>
          <p className="text-[14px] font-bold text-bloki-text-primary">Alejandro Reyes</p>
          <p className="text-[12px] text-primary font-medium mt-0.5">Real Estate Agent</p>
        </div>

        {/* Quick stats */}
        {[
          { icon: Calendar, label: 'Visits today', value: visitsToday, color: 'text-primary', bg: 'bg-primary-50' },
          { icon: CheckCircle2, label: 'Completed', value: 3, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { icon: TrendingUp, label: 'This week', value: calendarEvents.length + TODAY_SCHEDULE.length, color: 'text-secondary', bg: 'bg-secondary-50' },
        ].map(({ icon: Icon, label, value, color, bg }, i) => (
          <motion.div key={label} className="bg-white rounded-2xl border border-bloki-border p-4 flex items-center gap-4"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.08 }}>
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
              <Icon size={16} className={color} />
            </div>
            <div>
              <p className="text-[20px] font-extrabold text-bloki-text-primary leading-none">{value}</p>
              <p className="text-[11px] text-bloki-text-tertiary mt-0.5">{label}</p>
            </div>
          </motion.div>
        ))}

        {/* Quarter gauge */}
        <div className="bg-white rounded-2xl border border-bloki-border p-5">
          <MiniGauge value={187} max={365} label="Days to year end" />
        </div>

        {/* Upcoming */}
        <div className="bg-white rounded-2xl border border-bloki-border p-4 flex-1 overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-semibold text-bloki-text-primary">Upcoming</p>
            <div className="flex items-center gap-1">
              {calendarEvents.length > 5 && (
                <button
                  onClick={() => setShowAllUpcoming(true)}
                  className="text-[10px] font-semibold text-primary hover:underline flex items-center gap-0.5"
                >
                  See all <ArrowRight size={9} />
                </button>
              )}
              <button onClick={() => openAddEvent()} className="w-6 h-6 rounded-lg bg-primary-50 flex items-center justify-center hover:bg-primary-100 transition-colors ml-1">
                <Plus size={12} className="text-primary" />
              </button>
            </div>
          </div>
          <div className="space-y-2 overflow-y-auto max-h-40">
            {[...calendarEvents].sort((a, b) => a.day - b.day).slice(0, 5).map(e => {
              const cfg = EVENT_TYPES[e.type] || EVENT_TYPES.other
              return (
                <button key={e.id} className="w-full flex items-center gap-2.5 text-left hover:bg-bloki-bg p-1.5 rounded-xl transition-colors"
                  onClick={() => setSelectedEvent(e)}>
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: cfg.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-bloki-text-primary truncate">{e.title}</p>
                    <p className="text-[10px] text-bloki-text-tertiary">Nov {e.day} · {e.time}</p>
                  </div>
                </button>
              )
            })}
            {calendarEvents.length === 0 && (
              <p className="text-[12px] text-bloki-text-tertiary text-center py-4">No events</p>
            )}
          </div>
        </div>
      </div>

      <AddEventModal open={showAdd} onClose={() => { setShowAdd(false); setPrefillDay(null) }} prefillDay={prefillDay} />
      <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />

      {/* All Upcoming Events Modal */}
      <AnimatePresence>
        {showAllUpcoming && (
          <>
            <motion.div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[54]"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowAllUpcoming(false)} />
            <motion.div
              className="fixed inset-0 m-auto z-[55] bg-white rounded-card shadow-float border border-bloki-border overflow-hidden flex flex-col"
              style={{ width: 'min(560px, calc(100vw - 48px))', height: 'min(520px, calc(100vh - 48px))' }}
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-bloki-border flex-shrink-0">
                <div>
                  <h2 className="text-[16px] font-bold text-bloki-text-primary">All Upcoming Events</h2>
                  <p className="text-[12px] text-bloki-text-tertiary mt-0.5">{calendarEvents.length} events this month</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => { setShowAllUpcoming(false); openAddEvent() }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-white text-[12px] font-semibold hover:bg-primary/90 transition-colors">
                    <Plus size={12} /> Add event
                  </button>
                  <button onClick={() => setShowAllUpcoming(false)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-all">
                    <X size={15} />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-bloki-border">
                {[...calendarEvents].sort((a, b) => a.day - b.day).map((e, i) => {
                  const cfg = EVENT_TYPES[e.type] || EVENT_TYPES.other
                  return (
                    <motion.button
                      key={e.id}
                      className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-bloki-bg transition-colors text-left group"
                      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                      onClick={() => { setShowAllUpcoming(false); setSelectedEvent(e) }}
                    >
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: cfg.bg }}>
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: cfg.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-semibold text-bloki-text-primary truncate">{e.title}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-[11px] text-bloki-text-tertiary flex items-center gap-1">
                            <Clock size={10} /> Nov {e.day} · {e.time}
                          </span>
                          {e.client && (
                            <span className="text-[11px] text-bloki-text-tertiary flex items-center gap-1">
                              <User size={10} /> {e.client}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold flex-shrink-0"
                        style={{ background: cfg.bg, color: cfg.color }}>{cfg.label}</span>
                    </motion.button>
                  )
                })}
                {calendarEvents.length === 0 && (
                  <div className="flex flex-col items-center py-16 text-bloki-text-tertiary">
                    <Calendar size={28} className="mb-3 opacity-40" />
                    <p className="text-[13px]">No events this month</p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Day Events Modal */}
      <AnimatePresence>
        {dayEventsModal && (
          <>
            <motion.div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setDayEventsModal(null)} />
            <motion.div
              className="fixed inset-0 m-auto z-50 bg-white rounded-card shadow-float border border-bloki-border overflow-hidden flex flex-col"
              style={{ width: 'min(480px, calc(100vw - 48px))', maxHeight: 'min(480px, calc(100vh - 48px))' }}
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-bloki-border flex-shrink-0">
                <div>
                  <h2 className="text-[16px] font-bold text-bloki-text-primary">November {dayEventsModal?.day}</h2>
                  <p className="text-[12px] text-bloki-text-tertiary mt-0.5">{dayEventsModal?.events?.length} events</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => { setDayEventsModal(null); openAddEvent(dayEventsModal?.day) }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-white text-[12px] font-semibold hover:bg-primary/90 transition-colors">
                    <Plus size={12} /> Add
                  </button>
                  <button onClick={() => setDayEventsModal(null)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-all">
                    <X size={15} />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-bloki-border">
                {dayEventsModal?.events?.map((e, i) => {
                  const cfg = EVENT_TYPES[e.type] || EVENT_TYPES.other
                  return (
                    <motion.button
                      key={e.id}
                      className="w-full flex items-center gap-3 px-5 py-4 hover:bg-bloki-bg transition-colors text-left"
                      initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                      onClick={() => { setDayEventsModal(null); setSelectedEvent(e) }}
                    >
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1" style={{ background: cfg.color }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-semibold text-bloki-text-primary">{e.title}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-[12px] text-bloki-text-tertiary flex items-center gap-1"><Clock size={11} />{e.time}</span>
                          {e.client && <span className="text-[12px] text-bloki-text-tertiary flex items-center gap-1"><User size={11} />{e.client}</span>}
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                        style={{ background: cfg.bg, color: cfg.color }}>{cfg.label}</span>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
