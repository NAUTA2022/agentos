import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Upload, Palette, Type, Save, X, Image } from 'lucide-react'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

const PRESETS = [
  { name: 'BLOKI Default', primary: '#FF5A1F', secondary: '#7C6CFF' },
  { name: 'Ocean Blue', primary: '#0EA5E9', secondary: '#6366F1' },
  { name: 'Forest', primary: '#10B981', secondary: '#059669' },
  { name: 'Slate', primary: '#475569', secondary: '#7C3AED' },
  { name: 'Rose Gold', primary: '#F43F5E', secondary: '#FB923C' },
]

const DEFAULT_STATE = {
  primary: '#FF5A1F',
  secondary: '#7C6CFF',
  headingFont: 'Manrope',
  bodyFont: 'Inter',
  logoFile: null,
  faviconFile: null,
}

export default function BrandSettingsPage() {
  const [primary, setPrimary] = useState(DEFAULT_STATE.primary)
  const [secondary, setSecondary] = useState(DEFAULT_STATE.secondary)
  const [headingFont, setHeadingFont] = useState(DEFAULT_STATE.headingFont)
  const [bodyFont, setBodyFont] = useState(DEFAULT_STATE.bodyFont)
  const [logoFile, setLogoFile] = useState(null)
  const [faviconFile, setFaviconFile] = useState(null)
  const [saving, setSaving] = useState(false)

  const logoInputRef = useRef(null)
  const faviconInputRef = useRef(null)

  const handleFileChange = (e, setter) => {
    const file = e.target.files?.[0]
    if (!file) return
    const maxMB = 2
    if (file.size > maxMB * 1024 * 1024) {
      toast.error(`File too large. Max ${maxMB}MB allowed.`)
      return
    }
    setter({ name: file.name, url: URL.createObjectURL(file), size: (file.size / 1024).toFixed(0) + ' KB' })
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    toast.success('Brand settings saved successfully!')
  }

  const handleDiscard = () => {
    setPrimary(DEFAULT_STATE.primary)
    setSecondary(DEFAULT_STATE.secondary)
    setHeadingFont(DEFAULT_STATE.headingFont)
    setBodyFont(DEFAULT_STATE.bodyFont)
    setLogoFile(null)
    setFaviconFile(null)
    toast('Changes discarded', { icon: '↩️' })
  }

  return (
    <div className="max-w-4xl mx-auto px-8 py-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="mb-8">
          <h1 className="text-h3 font-heading font-bold">Brand Settings</h1>
          <p className="text-bloki-text-secondary mt-1">Customize the look and feel of your workspace</p>
        </div>

        <div className="space-y-6">
          {/* Logo & Favicon */}
          <div className="bloki-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Upload size={16} className="text-primary" />
              <h2 className="text-[15px] font-semibold">Logo & Favicon</h2>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {/* Logo upload */}
              <div>
                <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Logo</p>
                <input
                  ref={logoInputRef}
                  type="file"
                  accept=".png,.svg,.jpg,.jpeg,.webp"
                  className="hidden"
                  onChange={e => handleFileChange(e, setLogoFile)}
                />
                {logoFile ? (
                  <div className="border border-bloki-border rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-bloki-bg flex items-center justify-center overflow-hidden">
                        <img src={logoFile.url} alt="Logo" className="max-w-full max-h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-bloki-text-primary truncate">{logoFile.name}</p>
                        <p className="text-[11px] text-bloki-text-tertiary">{logoFile.size}</p>
                      </div>
                      <button
                        onClick={() => setLogoFile(null)}
                        className="w-6 h-6 rounded-lg hover:bg-red-50 flex items-center justify-center text-bloki-text-tertiary hover:text-red-500 transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <button
                      onClick={() => logoInputRef.current?.click()}
                      className="mt-3 text-[12px] font-medium text-primary hover:text-primary-600 transition-colors"
                    >
                      Replace file
                    </button>
                  </div>
                ) : (
                  <div
                    className="border-2 border-dashed border-bloki-border rounded-2xl p-8 text-center hover:border-primary-200 hover:bg-primary-50/30 transition-all cursor-pointer group"
                    onClick={() => logoInputRef.current?.click()}
                  >
                    <Image size={20} className="text-bloki-text-tertiary mx-auto mb-2 group-hover:text-primary transition-colors" />
                    <p className="text-[13px] text-bloki-text-secondary">Drop file or <span className="text-primary font-medium">browse</span></p>
                    <p className="text-[11px] text-bloki-text-tertiary mt-1">Recommended: 280×80px PNG/SVG</p>
                  </div>
                )}
              </div>

              {/* Favicon upload */}
              <div>
                <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-3">Favicon</p>
                <input
                  ref={faviconInputRef}
                  type="file"
                  accept=".ico,.png,.svg"
                  className="hidden"
                  onChange={e => handleFileChange(e, setFaviconFile)}
                />
                {faviconFile ? (
                  <div className="border border-bloki-border rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-bloki-bg flex items-center justify-center overflow-hidden">
                        <img src={faviconFile.url} alt="Favicon" className="max-w-full max-h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-bloki-text-primary truncate">{faviconFile.name}</p>
                        <p className="text-[11px] text-bloki-text-tertiary">{faviconFile.size}</p>
                      </div>
                      <button
                        onClick={() => setFaviconFile(null)}
                        className="w-6 h-6 rounded-lg hover:bg-red-50 flex items-center justify-center text-bloki-text-tertiary hover:text-red-500 transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <button
                      onClick={() => faviconInputRef.current?.click()}
                      className="mt-3 text-[12px] font-medium text-primary hover:text-primary-600 transition-colors"
                    >
                      Replace file
                    </button>
                  </div>
                ) : (
                  <div
                    className="border-2 border-dashed border-bloki-border rounded-2xl p-8 text-center hover:border-primary-200 hover:bg-primary-50/30 transition-all cursor-pointer group"
                    onClick={() => faviconInputRef.current?.click()}
                  >
                    <Upload size={20} className="text-bloki-text-tertiary mx-auto mb-2 group-hover:text-primary transition-colors" />
                    <p className="text-[13px] text-bloki-text-secondary">Drop file or <span className="text-primary font-medium">browse</span></p>
                    <p className="text-[11px] text-bloki-text-tertiary mt-1">Recommended: 32×32px ICO/PNG</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Colors */}
          <div className="bloki-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Palette size={16} className="text-primary" />
              <h2 className="text-[15px] font-semibold">Color Palette</h2>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {PRESETS.map(preset => (
                <button
                  key={preset.name}
                  onClick={() => { setPrimary(preset.primary); setSecondary(preset.secondary) }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${primary === preset.primary ? 'border-primary bg-primary-50' : 'border-bloki-border hover:border-bloki-border-md'}`}
                >
                  <div className="flex gap-1">
                    <span className="w-4 h-4 rounded-full" style={{ background: preset.primary }} />
                    <span className="w-4 h-4 rounded-full" style={{ background: preset.secondary }} />
                  </div>
                  <span className="text-[12px] font-medium text-bloki-text-secondary">{preset.name}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[['Primary Color', primary, setPrimary], ['Accent Color', secondary, setSecondary]].map(([label, value, setter]) => (
                <div key={label}>
                  <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">{label}</p>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={value}
                      onChange={e => setter(e.target.value)}
                      className="w-12 h-12 rounded-xl cursor-pointer border border-bloki-border p-1 bg-white"
                    />
                    <input
                      className="bloki-input flex-1 font-mono text-[13px]"
                      value={value}
                      onChange={e => setter(e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Preview */}
            <div className="mt-5 p-4 rounded-2xl bg-bloki-bg flex items-center gap-4 flex-wrap">
              <span className="text-[12px] text-bloki-text-tertiary">Preview:</span>
              <button className="px-4 py-2 rounded-pill text-white text-[13px] font-medium transition-all" style={{ background: primary }}>Primary Button</button>
              <button className="px-4 py-2 rounded-pill text-white text-[13px] font-medium" style={{ background: secondary }}>Accent Button</button>
              <span className="text-[14px] font-semibold" style={{ color: primary }}>Link text</span>
            </div>
          </div>

          {/* Typography */}
          <div className="bloki-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <Type size={16} className="text-primary" />
              <h2 className="text-[15px] font-semibold">Typography</h2>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                ['Heading Font', headingFont, setHeadingFont, ['Manrope', 'Inter', 'Poppins', 'Space Grotesk', 'Plus Jakarta Sans']],
                ['Body Font', bodyFont, setBodyFont, ['Inter', 'DM Sans', 'Manrope', 'Nunito', 'Lato']],
              ].map(([label, value, setter, options]) => (
                <div key={label}>
                  <p className="text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">{label}</p>
                  <select
                    className="bloki-input w-full text-[13px]"
                    value={value}
                    onChange={e => setter(e.target.value)}
                  >
                    {options.map(o => <option key={o}>{o}</option>)}
                  </select>
                  <p className="mt-2 text-[20px] font-bold" style={{ fontFamily: value }}>The quick brown fox</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={handleDiscard}>
              Discard Changes
            </Button>
            <Button variant="primary" icon={Save} loading={saving} onClick={handleSave}>
              Save Brand Settings
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
