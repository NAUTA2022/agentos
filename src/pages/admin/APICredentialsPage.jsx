import { useState } from 'react'
import { motion } from 'framer-motion'
import { Key, Eye, EyeOff, CheckCircle, XCircle, ToggleLeft, ToggleRight, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'

const PROVIDERS = [
  { id: 'openai', name: 'OpenAI', logo: '🤖', desc: 'GPT-4o, DALL-E 3, Embeddings', category: 'AI', enabled: true, key: 'sk-proj-...Ak9x', status: 'connected' },
  { id: 'anthropic', name: 'Anthropic', logo: '🧠', desc: 'Claude 3.5 Sonnet & Haiku', category: 'AI', enabled: true, key: 'sk-ant-...mN2p', status: 'connected' },
  { id: 'gemini', name: 'Google Gemini', logo: '♊', desc: 'Gemini 1.5 Pro & Flash', category: 'AI', enabled: false, key: '', status: 'disconnected' },
  { id: 'twilio', name: 'Twilio', logo: '📱', desc: 'SMS and WhatsApp messaging', category: 'Messaging', enabled: true, key: 'AC...8f2b', status: 'connected' },
  { id: 'smtp', name: 'SMTP / Email', logo: '✉️', desc: 'Transactional email delivery', category: 'Email', enabled: true, key: 'smtp.sendgrid.net', status: 'connected' },
  { id: 'google', name: 'Google OAuth', logo: '🔐', desc: 'SSO and calendar integration', category: 'Auth', enabled: false, key: '', status: 'disconnected' },
  { id: 'supabase', name: 'Supabase', logo: '🗄️', desc: 'Database and storage', category: 'Infrastructure', enabled: true, key: 'https://abc...supabase.co', status: 'connected' },
  { id: 'stripe', name: 'Stripe', logo: '💳', desc: 'Payment processing and billing', category: 'Payments', enabled: true, key: 'pk_live_...5Tv2', status: 'connected' },
]

function ProviderCard({ provider, index }) {
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(provider.enabled)
  const [key, setKey] = useState(provider.key)
  const [testing, setTesting] = useState(false)
  const [tested, setTested] = useState(null)

  const testConnection = async () => {
    setTesting(true)
    await new Promise(r => setTimeout(r, 1500))
    setTested(Math.random() > 0.2 ? 'success' : 'error')
    setTesting(false)
  }

  return (
    <motion.div className="bloki-card p-6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{provider.logo}</span>
          <div>
            <p className="text-[14px] font-semibold text-bloki-text-primary">{provider.name}</p>
            <p className="text-[12px] text-bloki-text-secondary">{provider.desc}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 rounded-pill text-[10px] font-semibold ${enabled ? 'bg-emerald-50 text-emerald-700' : 'bg-bloki-bg text-bloki-text-tertiary'}`}>{provider.category}</span>
          <button onClick={() => setEnabled(!enabled)} className="transition-colors">
            {enabled ? <ToggleRight size={22} className="text-primary" /> : <ToggleLeft size={22} className="text-bloki-text-tertiary" />}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="relative">
          <Key size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
          <input
            type={visible ? 'text' : 'password'}
            className="bloki-input w-full pl-10 pr-10 text-[13px]"
            placeholder={`Enter ${provider.name} API key...`}
            value={key}
            onChange={e => setKey(e.target.value)}
          />
          <button onClick={() => setVisible(!visible)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-bloki-text-tertiary hover:text-bloki-text-secondary transition-colors">
            {visible ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="xs" icon={Zap} loading={testing} onClick={testConnection} className="flex-1">
            Test Connection
          </Button>
          <Button variant="primary" size="xs" onClick={() => { if (!key.trim()) { toast.error('Enter an API key first'); return } toast.success(`${provider.name} key saved!`) }}>Save</Button>
          {tested === 'success' && <span className="flex items-center gap-1 text-[12px] text-emerald-600 font-medium"><CheckCircle size={13}/>OK</span>}
          {tested === 'error' && <span className="flex items-center gap-1 text-[12px] text-red-500 font-medium"><XCircle size={13}/>Failed</span>}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <span className={`w-1.5 h-1.5 rounded-full ${provider.status === 'connected' && enabled ? 'bg-emerald-500' : 'bg-bloki-text-tertiary'}`} />
        <span className="text-[11px] text-bloki-text-tertiary">{provider.status === 'connected' && enabled ? 'Connected & active' : 'Not configured'}</span>
      </div>
    </motion.div>
  )
}

export default function APICredentialsPage() {
  const categories = [...new Set(PROVIDERS.map(p => p.category))]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-h3 font-heading font-bold">API Credentials</h1>
        <p className="text-bloki-text-secondary mt-1">Manage third-party integrations and API keys</p>
      </div>

      {categories.map(cat => (
        <div key={cat} className="mb-8">
          <h2 className="text-[13px] font-semibold text-bloki-text-tertiary uppercase tracking-widest mb-4">{cat}</h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {PROVIDERS.filter(p => p.category === cat).map((p, i) => <ProviderCard key={p.id} provider={p} index={i} />)}
          </div>
        </div>
      ))}
    </motion.div>
  )
}
