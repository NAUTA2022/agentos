import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Upload, Download, MoreHorizontal, Trash2, Share2, Edit3,
  FileText, Image, Archive, File, Star, ArrowRight, FolderOpen,
  Plus, X, Eye, Clock, Users, ChevronLeft, ExternalLink, Copy
} from 'lucide-react'
import toast from 'react-hot-toast'

/* ─── Data ─────────────────────────────────────────── */
const FOLDERS = [
  { id: 'f1', name: 'Contracts', icon: '📄', files: 453, size: '11 GB', color: 'bg-emerald-50', iconBg: 'bg-emerald-100 text-emerald-600',
    contents: [
      { name: 'Penthouse42A_Contract_v3.pdf', size: '2.4 MB', type: 'pdf', modified: 'Nov 10, 2024' },
      { name: 'Lease_PatriciaL_2024.docx', size: '320 KB', type: 'doc', modified: 'Nov 8, 2024' },
      { name: 'VillaLomas_SaleAgreement.pdf', size: '1.8 MB', type: 'pdf', modified: 'Nov 6, 2024' },
      { name: 'Studio_Reforma_Renewal.pdf', size: '980 KB', type: 'pdf', modified: 'Oct 28, 2024' },
      { name: 'CommercialLease_Corp.docx', size: '450 KB', type: 'doc', modified: 'Oct 20, 2024' },
    ]
  },
  { id: 'f2', name: 'Marketing', icon: '📸', files: 84, size: '3.6 GB', color: 'bg-blue-50', iconBg: 'bg-blue-100 text-blue-600',
    contents: [
      { name: 'Brand_Guideline_v2.pdf', size: '12 MB', type: 'pdf', modified: 'Nov 9, 2024' },
      { name: 'Penthouse42A_HeroShot.jpg', size: '4.1 MB', type: 'image', modified: 'Nov 7, 2024' },
      { name: 'BLOKI_LogoPack.zip', size: '48 MB', type: 'archive', modified: 'Oct 31, 2024' },
      { name: 'SocialMedia_Templates.psd', size: '67 MB', type: 'doc', modified: 'Oct 15, 2024' },
    ]
  },
  { id: 'f3', name: 'Personal', icon: '🗂️', files: 287, size: '8.9 GB', color: 'bg-violet-50', iconBg: 'bg-violet-100 text-violet-600',
    contents: [
      { name: 'ID_Passport_Scan.pdf', size: '1.2 MB', type: 'pdf', modified: 'Aug 14, 2024' },
      { name: 'TaxReturn_2024.xlsx', size: '340 KB', type: 'doc', modified: 'Jul 12, 2024' },
      { name: 'AgentLicense_2024.pdf', size: '520 KB', type: 'pdf', modified: 'Jan 5, 2024' },
    ]
  },
  { id: 'f4', name: 'Portfolio', icon: '🏠', files: 56, size: '6 GB', color: 'bg-amber-50', iconBg: 'bg-amber-100 text-amber-600',
    contents: [
      { name: 'Penthouse42A_FloorPlan.pdf', size: '3.2 MB', type: 'pdf', modified: 'Nov 7, 2024' },
      { name: 'VillaLosPinos_Gallery.zip', size: '182 MB', type: 'archive', modified: 'Nov 2, 2024' },
      { name: 'StudioReforma_Listing.pdf', size: '780 KB', type: 'pdf', modified: 'Oct 25, 2024' },
    ]
  },
]

const QUICK_ACCESS = [
  { id: 'q1', name: 'Contracts 2024', type: 'folder', files: 8, color: 'bg-emerald-500', members: [{ i: 'R' }, { i: 'S' }, { i: 'C' }], extra: 5,
    folderId: 'f1' },
  { id: 'q2', name: 'Brand Guideline.pdf', type: 'pdf', size: '12 MB', color: 'bg-white', members: [{ i: 'A' }, { i: 'M' }], extra: 8,
    preview: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80' },
  { id: 'q3', name: 'Penthouse 42A Tour.mp4', type: 'video', size: '237 MB', color: 'bg-white', members: [{ i: 'J' }], extra: 0,
    preview: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80' },
]

const STORAGE_TYPES = [
  { label: 'Videos', files: '302 files', gb: 16.2, color: '#EF4444' },
  { label: 'Photos', files: '1,872 files', gb: 12.1, color: '#10B981' },
  { label: 'Documents', files: '576 files', gb: 9, color: '#F59E0B' },
  { label: 'Other Files', files: '249 files', gb: 5.1, color: '#3B82F6' },
]

const INITIAL_DOCS = [
  { id: 'd1', name: 'Contract_Penthouse42A_v3.pdf', type: 'pdf', size: '2.4 MB', modified: 'Nov 10, 2024 · 12:54', shared: 2,
    preview: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80' },
  { id: 'd2', name: 'Project Brief & Assets.zip', type: 'archive', size: '48 MB', modified: 'Nov 10, 2024 · 11:15', shared: 10 },
  { id: 'd3', name: 'Logo Guideline.pdf', type: 'pdf', size: '5.1 MB', modified: 'Nov 10, 2024 · 10:26', shared: 6,
    preview: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80' },
  { id: 'd4', name: 'Landing Page Brief.pdf', type: 'pdf', size: '840 KB', modified: 'Nov 9, 2024 · 09:37', shared: 2 },
  { id: 'd5', name: 'Lease_Agreement_PatriciaL.docx', type: 'doc', size: '320 KB', modified: 'Nov 8, 2024 · 16:20', shared: 0 },
  { id: 'd6', name: 'VillaLomas_FloorPlan.pdf', type: 'pdf', size: '3.2 MB', modified: 'Nov 7, 2024 · 14:05', shared: 3,
    preview: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800&q=80' },
]

const TYPE_CONFIG = {
  pdf:     { bg: 'bg-red-50',    text: 'text-red-500',    Icon: FileText, label: 'PDF' },
  image:   { bg: 'bg-blue-50',   text: 'text-blue-500',   Icon: Image,    label: 'IMG' },
  archive: { bg: 'bg-amber-50',  text: 'text-amber-500',  Icon: Archive,  label: 'ZIP' },
  doc:     { bg: 'bg-violet-50', text: 'text-violet-500', Icon: FileText, label: 'DOC' },
  video:   { bg: 'bg-pink-50',   text: 'text-pink-500',   Icon: File,     label: 'MP4' },
  default: { bg: 'bg-bloki-bg',  text: 'text-bloki-text-secondary', Icon: File, label: 'FILE' },
}

/* ─── Storage Gauge SVG ─────────────────────────────── */
function StorageGauge({ usedGB, totalGB }) {
  const pct = Math.min(usedGB / totalGB, 1)
  const r = 68, cx = 100, cy = 92
  const circ = Math.PI * r
  const filled = pct * circ
  const path = `M ${cx - r},${cy} A ${r},${r} 0 0 1 ${cx + r},${cy}`
  return (
    <svg viewBox="0 0 200 108" className="w-full max-w-[200px] mx-auto">
      <defs>
        <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
      </defs>
      <path d={path} fill="none" stroke="#F1F5F9" strokeWidth="14" strokeLinecap="round" />
      <motion.path
        d={path} fill="none" stroke="url(#gaugeGrad)" strokeWidth="14" strokeLinecap="round"
        strokeDasharray={`${filled} ${circ}`}
        initial={{ strokeDasharray: `0 ${circ}` }}
        animate={{ strokeDasharray: `${filled} ${circ}` }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
      <text x="100" y="72" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0F0F0E">{usedGB} GB</text>
      <text x="100" y="90" textAnchor="middle" fontSize="10" fill="#9CA3AF">of {totalGB} GB capacity</text>
    </svg>
  )
}

/* ─── Doc Row Menu ──────────────────────────────────── */
function DocMenu({ doc, onDelete, onRename }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useState(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  })
  return (
    <div ref={ref} className="relative">
      <button onClick={e => { e.stopPropagation(); setOpen(!open) }}
        className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-bloki-bg transition-colors text-bloki-text-tertiary">
        <MoreHorizontal size={14} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="absolute right-0 top-9 z-50 w-44 bg-white rounded-2xl shadow-float border border-bloki-border overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: -6 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -6 }} transition={{ duration: 0.13 }}>
            <button onClick={() => { onRename(); setOpen(false) }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-bloki-text-secondary hover:bg-bloki-bg">
              <Edit3 size={13} />Rename
            </button>
            <button onClick={() => { toast.success('Share link copied!'); setOpen(false) }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-bloki-text-secondary hover:bg-bloki-bg">
              <Share2 size={13} />Share link
            </button>
            <button onClick={() => { toast.success(`Downloading ${doc.name}…`); setOpen(false) }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-bloki-text-secondary hover:bg-bloki-bg">
              <Download size={13} />Download
            </button>
            <div className="border-t border-bloki-border mx-3 my-1" />
            <button onClick={() => { onDelete(); setOpen(false) }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-red-500 hover:bg-red-50">
              <Trash2 size={13} />Delete
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── File Preview Modal ────────────────────────────── */
function FilePreviewModal({ file, onClose }) {
  if (!file) return null
  const cfg = TYPE_CONFIG[file.type] || TYPE_CONFIG.default
  const Icon = cfg.Icon
  const hasPreview = !!file.preview

  return (
    <AnimatePresence>
      {file && (
        <>
          <motion.div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[62]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} />
          <motion.div
            className="fixed inset-y-0 right-0 z-[63] bg-white flex flex-col overflow-hidden shadow-float"
            style={{ width: 'min(600px, 100vw)' }}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-bloki-border flex-shrink-0">
              <button onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-all">
                <X size={16} />
              </button>
              <div className={`w-8 h-8 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon size={15} className={cfg.text} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold text-bloki-text-primary truncate">{file.name}</p>
                <p className="text-[11px] text-bloki-text-tertiary">{file.size} · {cfg.label}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { navigator.clipboard?.writeText(`https://bloki.app/docs/${file.id}`); toast.success('Link copied!') }}
                  className="w-8 h-8 rounded-xl border border-bloki-border flex items-center justify-center text-bloki-text-tertiary hover:text-primary hover:border-primary-200 transition-all">
                  <Copy size={13} />
                </button>
                <button onClick={() => toast.success(`Downloading ${file.name}…`)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-[12px] font-semibold hover:bg-primary/90 transition-colors">
                  <Download size={12} /> Download
                </button>
              </div>
            </div>

            {/* Preview area */}
            <div className="flex-1 overflow-y-auto">
              {hasPreview ? (
                <div className="relative bg-bloki-bg" style={{ height: 320 }}>
                  <img src={file.preview} alt={file.name}
                    className="w-full h-full object-cover"
                    onError={e => { e.target.style.display = 'none' }} />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/20">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-float">
                      <Eye size={18} className="text-bloki-text-primary" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 bg-bloki-bg border-b border-bloki-border">
                  <div className={`w-20 h-20 rounded-2xl ${cfg.bg} flex items-center justify-center mb-4`}>
                    <Icon size={36} className={cfg.text} />
                  </div>
                  <p className="text-[14px] font-semibold text-bloki-text-primary mb-1">{file.name}</p>
                  <p className="text-[12px] text-bloki-text-tertiary">Preview not available for this file type</p>
                </div>
              )}

              {/* File info */}
              <div className="p-6 space-y-5">
                <div>
                  <p className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">File information</p>
                  <div className="space-y-3">
                    {[
                      { label: 'File name', value: file.name },
                      { label: 'Size', value: file.size },
                      { label: 'Type', value: cfg.label },
                      { label: 'Last modified', value: file.modified || 'Recently' },
                      { label: 'Shared with', value: file.shared === 0 ? 'Only you' : `${file.shared} members` },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex items-center justify-between py-2.5 border-b border-bloki-border last:border-0">
                        <span className="text-[13px] text-bloki-text-tertiary">{label}</span>
                        <span className="text-[13px] font-medium text-bloki-text-primary">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: Download, label: 'Download', action: () => toast.success(`Downloading…`) },
                    { icon: Share2, label: 'Share', action: () => toast.success('Share link copied!') },
                    { icon: Trash2, label: 'Delete', action: () => { toast.success('File deleted'); onClose() }, red: true },
                  ].map(({ icon: BtnIcon, label, action, red }) => (
                    <button key={label} onClick={action}
                      className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all ${red ? 'border-red-100 text-red-500 hover:bg-red-50' : 'border-bloki-border text-bloki-text-secondary hover:bg-bloki-bg hover:border-primary-200 hover:text-primary'}`}>
                      <BtnIcon size={16} />
                      <span className="text-[11px] font-medium">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/* ─── Folder Detail Modal ───────────────────────────── */
function FolderDetailModal({ folder, onClose, onOpenFile }) {
  const [search, setSearch] = useState('')
  if (!folder) return null

  const contents = (folder.contents || []).filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <AnimatePresence>
      {folder && (
        <>
          <motion.div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} />
          <motion.div
            className="fixed inset-y-0 right-0 z-[61] bg-white flex flex-col overflow-hidden shadow-float"
            style={{ width: 'min(600px, 100vw)' }}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            {/* Header */}
            <div className={`flex items-center gap-3 px-5 py-4 border-b border-bloki-border flex-shrink-0`}>
              <button onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-all">
                <X size={16} />
              </button>
              <div className={`w-9 h-9 rounded-xl ${folder.iconBg} flex items-center justify-center text-xl flex-shrink-0`}>
                {folder.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-bold text-bloki-text-primary">{folder.name}</p>
                <p className="text-[11px] text-bloki-text-tertiary">{folder.files} files · {folder.size}</p>
              </div>
              <button onClick={() => toast.success('Share link copied!')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-bloki-border text-[12px] font-medium text-bloki-text-secondary hover:bg-bloki-bg transition-colors">
                <Share2 size={12} /> Share folder
              </button>
            </div>

            {/* Search */}
            <div className="px-5 py-3 border-b border-bloki-border flex-shrink-0">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
                <input className="bloki-input w-full pl-9 text-[13px] py-2"
                  placeholder={`Search in ${folder.name}…`}
                  value={search} onChange={e => setSearch(e.target.value)} />
              </div>
            </div>

            {/* File list */}
            <div className="flex-1 overflow-y-auto">
              {contents.length === 0 ? (
                <div className="flex flex-col items-center py-16 text-bloki-text-tertiary">
                  <FolderOpen size={32} className="mb-3 opacity-40" />
                  <p className="text-[13px]">No files found</p>
                </div>
              ) : (
                <div className="divide-y divide-bloki-border">
                  {contents.map((file, i) => {
                    const cfg = TYPE_CONFIG[file.type] || TYPE_CONFIG.default
                    const Icon = cfg.Icon
                    return (
                      <motion.button
                        key={file.name}
                        className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-bloki-bg/50 transition-colors text-left group"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => onOpenFile({ ...file, id: `f-${i}`, shared: 1, modified: file.modified })}
                      >
                        <div className={`w-9 h-9 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                          <Icon size={16} className={cfg.text} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-medium text-bloki-text-primary truncate">{file.name}</p>
                          <div className="flex items-center gap-3 mt-0.5">
                            <span className="text-[11px] text-bloki-text-tertiary">{file.size}</span>
                            <span className="text-[11px] text-bloki-text-tertiary flex items-center gap-1">
                              <Clock size={10} /> {file.modified}
                            </span>
                          </div>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <button onClick={e => { e.stopPropagation(); toast.success(`Downloading ${file.name}…`) }}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-white hover:shadow-soft transition-all">
                            <Download size={12} />
                          </button>
                          <button onClick={e => { e.stopPropagation(); toast.success('Share link copied!') }}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-white hover:shadow-soft transition-all">
                            <Share2 size={12} />
                          </button>
                        </div>
                      </motion.button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 border-t border-bloki-border flex items-center justify-between flex-shrink-0 bg-bloki-bg/50">
              <p className="text-[12px] text-bloki-text-tertiary">{folder.files} total files · {folder.size}</p>
              <button onClick={() => toast.success('File uploaded to folder!')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-[12px] font-semibold hover:bg-primary/90 transition-colors">
                <Upload size={12} /> Upload here
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/* ─── All Folders Modal ─────────────────────────────── */
function AllFoldersModal({ open, onClose, onOpenFolder }) {
  if (!open) return null
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} />
          <motion.div
            className="fixed inset-0 m-auto z-[61] bg-white rounded-card shadow-float border border-bloki-border overflow-hidden flex flex-col"
            style={{ width: 'min(720px, calc(100vw - 48px))', height: 'min(560px, calc(100vh - 48px))' }}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-bloki-border flex-shrink-0">
              <div>
                <h2 className="text-[16px] font-bold text-bloki-text-primary">All Folders</h2>
                <p className="text-[12px] text-bloki-text-tertiary mt-0.5">{FOLDERS.length} folders · {FOLDERS.reduce((a, f) => a + f.files, 0)} total files</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-all">
                <X size={15} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FOLDERS.map((folder, i) => (
                  <motion.button
                    key={folder.id}
                    className={`${folder.color} rounded-2xl p-5 cursor-pointer hover:shadow-card-hover transition-all text-left group`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ y: -2 }}
                    onClick={() => { onOpenFolder(folder); onClose() }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${folder.iconBg} flex items-center justify-center text-2xl`}>
                        {folder.icon}
                      </div>
                      <ArrowRight size={16} className="text-bloki-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
                    </div>
                    <p className="text-[15px] font-bold text-bloki-text-primary mb-1">{folder.name}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-bloki-text-tertiary">{folder.files} files</span>
                      <span className="text-[13px] font-bold text-bloki-text-primary">{folder.size}</span>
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

/* ─── All Files Modal ───────────────────────────────── */
function AllFilesModal({ open, onClose, docs, onOpenFile }) {
  const [search, setSearch] = useState('')
  const filtered = docs.filter(d => d.name.toLowerCase().includes(search.toLowerCase()))
  if (!open) return null

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} />
          <motion.div
            className="fixed inset-0 m-auto z-[61] bg-white rounded-card shadow-float border border-bloki-border overflow-hidden flex flex-col"
            style={{ width: 'min(800px, calc(100vw - 48px))', height: 'min(620px, calc(100vh - 48px))' }}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          >
            <div className="flex items-center gap-4 px-6 py-4 border-b border-bloki-border flex-shrink-0">
              <div className="flex-1">
                <h2 className="text-[16px] font-bold text-bloki-text-primary">All Files</h2>
                <p className="text-[12px] text-bloki-text-tertiary mt-0.5">{docs.length} files in your workspace</p>
              </div>
              <div className="relative w-64">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
                <input className="bloki-input w-full pl-9 text-[13px] py-2"
                  placeholder="Search files…"
                  value={search} onChange={e => setSearch(e.target.value)} autoFocus />
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-bloki-text-tertiary hover:bg-bloki-bg transition-all">
                <X size={15} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {/* Header row */}
              <div className="grid grid-cols-[1fr_140px_100px_80px] gap-2 px-6 py-3 border-b border-bloki-border bg-bloki-bg sticky top-0 z-10">
                {['Name', 'Last modified', 'Shared', ''].map(h => (
                  <span key={h} className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">{h}</span>
                ))}
              </div>
              {filtered.map((doc, i) => {
                const cfg = TYPE_CONFIG[doc.type] || TYPE_CONFIG.default
                const Icon = cfg.Icon
                return (
                  <motion.button
                    key={doc.id}
                    className="w-full grid grid-cols-[1fr_140px_100px_80px] gap-2 items-center px-6 py-3.5 border-b border-bloki-border last:border-0 hover:bg-bloki-bg/50 transition-colors text-left group"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                    onClick={() => { onOpenFile(doc); onClose() }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                        <Icon size={14} className={cfg.text} />
                      </div>
                      <span className="text-[13px] font-medium text-bloki-text-primary truncate">{doc.name}</span>
                    </div>
                    <span className="text-[12px] text-bloki-text-tertiary">{doc.modified}</span>
                    <span className="text-[12px] text-bloki-text-secondary">{doc.shared === 0 ? 'Only you' : `${doc.shared} members`}</span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity justify-end">
                      <button onClick={e => { e.stopPropagation(); toast.success(`Downloading ${doc.name}…`) }}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-bloki-text-tertiary hover:bg-white hover:shadow-soft">
                        <Download size={12} />
                      </button>
                    </div>
                  </motion.button>
                )
              })}
              {filtered.length === 0 && (
                <div className="py-12 text-center text-[13px] text-bloki-text-tertiary">No files match your search</div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/* ─── Main Page ─────────────────────────────────────── */
export default function DocumentsPage() {
  const [docs, setDocs] = useState(INITIAL_DOCS)
  const [search, setSearch] = useState('')
  const [renamingId, setRenamingId] = useState(null)
  const [renameValue, setRenameValue] = useState('')
  const fileInputRef = useRef(null)

  // Modal state
  const [selectedFile, setSelectedFile]     = useState(null)
  const [selectedFolder, setSelectedFolder] = useState(null)
  const [showAllFolders, setShowAllFolders] = useState(false)
  const [showAllFiles, setShowAllFiles]     = useState(false)

  const filtered = docs.filter(d => d.name.toLowerCase().includes(search.toLowerCase()))

  const handleUpload = (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    const newDocs = files.map(file => {
      const ext = file.name.split('.').pop().toLowerCase()
      const type = ext === 'pdf' ? 'pdf' : ['jpg', 'jpeg', 'png', 'webp'].includes(ext) ? 'image' : ['zip', 'rar'].includes(ext) ? 'archive' : ext === 'mp4' ? 'video' : 'doc'
      const kb = file.size / 1024
      const size = kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.round(kb)} KB`
      return { id: `d${Date.now()}-${Math.random()}`, name: file.name, type, size, modified: 'Just now', shared: 0 }
    })
    setDocs(prev => [...newDocs, ...prev])
    toast.success(`${files.length} file${files.length > 1 ? 's' : ''} uploaded!`)
    e.target.value = ''
  }

  const deleteDoc = (id) => { setDocs(prev => prev.filter(d => d.id !== id)); toast.success('Deleted') }
  const startRename = (doc) => { setRenamingId(doc.id); setRenameValue(doc.name) }
  const confirmRename = (id) => {
    if (renameValue.trim()) { setDocs(prev => prev.map(d => d.id === id ? { ...d, name: renameValue.trim() } : d)); toast.success('Renamed!') }
    setRenamingId(null)
  }

  const usedGB = 42.4
  const totalGB = 50

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col xl:flex-row gap-6 min-h-0">

      {/* ── Left: Main content ── */}
      <div className="flex-1 min-w-0 space-y-6">

        {/* Search bar */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
            <input
              className="bloki-input w-full pl-11 py-3 text-[14px]"
              placeholder="Search your files..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <input ref={fileInputRef} type="file" className="hidden" multiple onChange={handleUpload} />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary-600 transition-colors flex-shrink-0"
          >
            <Upload size={14} /> Upload
          </button>
        </div>

        {/* Quick Access */}
        <div>
          <h2 className="text-[15px] font-bold text-bloki-text-primary mb-3">Quick Access</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {QUICK_ACCESS.map((item, i) => {
              const folder = item.type === 'folder' ? FOLDERS.find(f => f.id === item.folderId) : null
              return (
                <motion.div
                  key={item.id}
                  className={`rounded-2xl p-4 cursor-pointer transition-all hover:shadow-soft ${item.type === 'folder' ? item.color + ' text-white' : 'bg-white border border-bloki-border hover:border-primary-200'}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -2 }}
                  onClick={() => {
                    if (folder) setSelectedFolder(folder)
                    else setSelectedFile({ id: item.id, name: item.name, type: item.type, size: item.size, shared: item.extra, modified: 'Recently', preview: item.preview })
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.type === 'folder' ? 'bg-white/20' : TYPE_CONFIG[item.type]?.bg || 'bg-bloki-bg'}`}>
                      {item.type === 'folder'
                        ? <FolderOpen size={18} className="text-white" />
                        : (() => { const C = TYPE_CONFIG[item.type]?.Icon || File; return <C size={18} className={TYPE_CONFIG[item.type]?.text || ''} /> })()
                      }
                    </div>
                    {/* Avatar stack */}
                    <div className="flex items-center">
                      {item.members.slice(0, 3).map((m, mi) => (
                        <div key={mi} style={{ marginLeft: mi > 0 ? -8 : 0 }}
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${item.type === 'folder' ? 'bg-white/30 border-white/40 text-white' : 'bg-gradient-primary border-white text-white'}`}>
                          {m.i}
                        </div>
                      ))}
                      {item.extra > 0 && (
                        <div style={{ marginLeft: -8 }} className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-[9px] font-bold ${item.type === 'folder' ? 'bg-white/20 border-white/30 text-white' : 'bg-bloki-bg border-white text-bloki-text-secondary'}`}>
                          +{item.extra}
                        </div>
                      )}
                    </div>
                  </div>
                  <p className={`text-[13px] font-semibold truncate ${item.type === 'folder' ? 'text-white' : 'text-bloki-text-primary'}`}>{item.name}</p>
                  <p className={`text-[11px] mt-0.5 ${item.type === 'folder' ? 'text-white/70' : 'text-bloki-text-tertiary'}`}>
                    {item.type === 'folder' ? `${item.files} files` : item.size}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Folders */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15px] font-bold text-bloki-text-primary">Folders</h2>
            <button
              onClick={() => setShowAllFolders(true)}
              className="flex items-center gap-1 text-[13px] font-medium text-primary hover:text-primary-600 transition-colors"
            >
              See all <ArrowRight size={13} />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {FOLDERS.map((folder, i) => (
              <motion.div
                key={folder.id}
                className={`${folder.color} rounded-2xl p-4 cursor-pointer hover:shadow-soft transition-all group`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -2 }}
                onClick={() => setSelectedFolder(folder)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl ${folder.iconBg} flex items-center justify-center text-lg`}>
                    {folder.icon}
                  </div>
                  <button
                    onClick={e => { e.stopPropagation(); setSelectedFolder(folder) }}
                    className="w-6 h-6 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white/60 transition-all text-bloki-text-tertiary"
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>
                <p className="text-[13px] font-semibold text-bloki-text-primary">{folder.name}</p>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-[11px] text-bloki-text-tertiary">{folder.files} files</span>
                  <span className="text-[12px] font-bold text-bloki-text-primary">{folder.size}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Files */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15px] font-bold text-bloki-text-primary">Recent Files</h2>
            <button
              onClick={() => setShowAllFiles(true)}
              className="flex items-center gap-1 text-[13px] font-medium text-primary hover:text-primary-600 transition-colors"
            >
              See all <ArrowRight size={13} />
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-bloki-border overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[1fr_160px_100px_40px] gap-2 px-5 py-3 border-b border-bloki-border">
              {['Name', 'Last modified', 'Member', ''].map(h => (
                <span key={h} className="text-[11px] font-semibold text-bloki-text-tertiary uppercase tracking-wider">{h}</span>
              ))}
            </div>
            <AnimatePresence initial={false}>
              {filtered.map((doc, i) => {
                const cfg = TYPE_CONFIG[doc.type] || TYPE_CONFIG.default
                const Icon = cfg.Icon
                return (
                  <motion.div
                    key={doc.id}
                    className="grid grid-cols-[1fr_160px_100px_40px] gap-2 items-center px-5 py-3.5 border-b border-bloki-border last:border-0 hover:bg-bloki-bg/50 transition-colors cursor-pointer group"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => setSelectedFile(doc)}
                  >
                    {/* Name */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                        <Icon size={14} className={cfg.text} />
                      </div>
                      {renamingId === doc.id ? (
                        <input
                          className="bloki-input text-[13px] py-1 px-2 w-full max-w-[200px]"
                          value={renameValue}
                          onChange={e => setRenameValue(e.target.value)}
                          onBlur={() => confirmRename(doc.id)}
                          onKeyDown={e => { if (e.key === 'Enter') confirmRename(doc.id); if (e.key === 'Escape') setRenamingId(null) }}
                          autoFocus onClick={e => e.stopPropagation()}
                        />
                      ) : (
                        <span className={`text-[13px] font-medium truncate ${i < 2 ? 'text-primary' : 'text-bloki-text-primary'} group-hover:text-primary transition-colors`}>{doc.name}</span>
                      )}
                    </div>
                    {/* Modified */}
                    <span className="text-[12px] text-bloki-text-tertiary whitespace-nowrap">{doc.modified}</span>
                    {/* Members */}
                    <span className="text-[12px] text-bloki-text-secondary">
                      {doc.shared === 0 ? 'Only you' : `${doc.shared} members`}
                    </span>
                    {/* Actions */}
                    <div onClick={e => e.stopPropagation()}>
                      <DocMenu doc={doc} onDelete={() => deleteDoc(doc.id)} onRename={() => startRename(doc)} />
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
            {filtered.length === 0 && (
              <div className="py-12 text-center text-[14px] text-bloki-text-tertiary">No files found</div>
            )}
          </div>
        </div>
      </div>

      {/* ── Right: Storage panel ── */}
      <div className="xl:w-72 flex-shrink-0 space-y-4">

        {/* Storage gauge */}
        <div className="bg-white rounded-2xl border border-bloki-border p-5">
          <StorageGauge usedGB={usedGB} totalGB={totalGB} />
          <div className="mt-3 space-y-3">
            {STORAGE_TYPES.map((st, i) => (
              <motion.div key={st.label} className="flex items-center gap-3"
                initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.08 }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: st.color + '18' }}>
                  <span className="w-3 h-3 rounded-sm" style={{ background: st.color, display: 'block' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-bloki-text-primary">{st.label}</p>
                  <p className="text-[11px] text-bloki-text-tertiary">{st.files}</p>
                </div>
                <span className="text-[13px] font-bold text-bloki-text-primary flex-shrink-0">{st.gb} GB</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Upload CTA */}
        <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl border border-primary-100 p-5 text-center">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-soft">
            <Plus size={20} className="text-primary" />
          </div>
          <p className="text-[14px] font-bold text-bloki-text-primary">Add More Files</p>
          <p className="text-[12px] text-bloki-text-secondary mt-1 mb-4">Drag & drop or click to upload</p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2.5 rounded-xl bg-primary text-white text-[13px] font-semibold hover:bg-primary-600 transition-colors"
          >
            Upload Files
          </button>
        </div>

        {/* Starred */}
        <div className="bg-white rounded-2xl border border-bloki-border p-5">
          <div className="flex items-center gap-2 mb-4">
            <Star size={14} className="text-amber-400" />
            <h3 className="text-[13px] font-semibold text-bloki-text-primary">Starred</h3>
          </div>
          {[
            { name: 'Contracts 2024', folderId: 'f1', type: 'folder' },
            { name: 'Brand Guideline.pdf', id: 'd3', type: 'pdf' },
          ].map((item) => (
            <button
              key={item.name}
              className="w-full flex items-center gap-3 py-2 hover:bg-bloki-bg rounded-xl px-2 -mx-2 transition-colors text-left"
              onClick={() => {
                if (item.folderId) {
                  const f = FOLDERS.find(x => x.id === item.folderId)
                  if (f) setSelectedFolder(f)
                } else {
                  const d = docs.find(x => x.id === item.id) || { id: item.id, name: item.name, type: item.type, size: '5.1 MB', modified: 'Recently', shared: 6 }
                  setSelectedFile(d)
                }
              }}
            >
              <FileText size={14} className="text-bloki-text-tertiary flex-shrink-0" />
              <span className="text-[12px] text-bloki-text-secondary truncate">{item.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Modals ── */}
      <FilePreviewModal file={selectedFile} onClose={() => setSelectedFile(null)} />
      <FolderDetailModal
        folder={selectedFolder}
        onClose={() => setSelectedFolder(null)}
        onOpenFile={(f) => { setSelectedFolder(null); setSelectedFile(f) }}
      />
      <AllFoldersModal
        open={showAllFolders}
        onClose={() => setShowAllFolders(false)}
        onOpenFolder={(f) => setSelectedFolder(f)}
      />
      <AllFilesModal
        open={showAllFiles}
        onClose={() => setShowAllFiles(false)}
        docs={docs}
        onOpenFile={(f) => setSelectedFile(f)}
      />
    </motion.div>
  )
}
