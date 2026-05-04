import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, FileText, BarChart3, Search, Image, Zap, ArrowRight, RotateCcw } from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import { useUIStore } from '@/stores/uiStore'

const TOOLS = [
  { id: 'desc', icon: FileText, label: 'Property Description', desc: 'Generate compelling listing descriptions with SEO optimization', color: 'primary', badge: 'Most used', prompt: 'Write a professional property listing description optimized for luxury buyers. Include highlights, amenities, and a compelling call to action.' },
  { id: 'report', icon: BarChart3, label: 'Performance Report', desc: 'Create detailed reports from your portfolio data', color: 'secondary', badge: null, prompt: 'Generate a detailed performance report for my real estate portfolio. Include revenue trends, top-performing properties, and recommendations.' },
  { id: 'score', icon: Zap, label: 'Lead Score', desc: 'Analyze and score your leads with AI insights', color: 'emerald', badge: 'New', prompt: 'Analyze my current CRM leads and score them by purchase likelihood. Identify the top 3 leads I should prioritize this week and explain why.' },
  { id: 'search', icon: Search, label: 'Document Search', desc: 'Semantic search across all your documents', color: 'amber', badge: null, prompt: 'Search my documents and contracts for information about lease renewals, payment terms, and tenant contact details.' },
  { id: 'image', icon: Image, label: 'Image Generation', desc: 'Create property renders and marketing visuals', color: 'blue', badge: 'Beta', prompt: 'Generate a marketing image concept for a luxury penthouse listing targeting high-net-worth buyers in Mexico City.' },
  { id: 'draft', icon: FileText, label: 'Email Draft', desc: 'Personalize client communications with AI', color: 'rose', badge: null, prompt: 'Draft a personalized follow-up email for a prospect who visited a property last week. Keep it warm, professional, and include a clear next step.' },
]

const QUICK_CHIPS = ['Write property description', 'Score my leads', 'Create performance report']

const RECENT = [
  { prompt: 'Write listing description for Penthouse 42A Polanco', time: '10m ago' },
  { prompt: 'Score leads from last week CRM import', time: '2h ago' },
  { prompt: 'Generate October performance report', time: 'Yesterday' },
]

export default function AIToolsPage() {
  const { openAICopilot, openAICopilotWith, openAICopilotFocus } = useUIStore()
  const [heroInput, setHeroInput] = useState('')

  const handleGenerate = () => {
    const text = heroInput.trim()
    if (!text) { toast.error('Enter a prompt first'); return }
    openAICopilotWith(text)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title="AI Tools"
        subtitle="Powered by GPT-4o and Claude 3.5"
        actions={<Button variant="ai" size="sm" icon={Sparkles} onClick={openAICopilot}>Open AI Copilot</Button>}
      />

      {/* Hero prompt */}
      <motion.div
        className="bloki-card p-6 lg:p-8 mb-8 bg-gradient-to-br from-secondary-50 to-primary-50 relative overflow-hidden"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="orb w-64 h-64 bg-secondary/10 -top-16 -right-16" />
        <div className="orb w-48 h-48 bg-primary/8 -bottom-8 -left-8" />
        <div className="relative">
          <h2 className="text-h4 font-heading font-bold text-bloki-text-primary mb-1.5">What can I help you with?</h2>
          <p className="text-bloki-text-secondary mb-5 text-[14px]">Ask anything about your properties, clients, contracts or market data.</p>
          <div className="flex items-center gap-3">
            <input
              className="bloki-input flex-1 text-[14px] bg-white/80"
              placeholder="e.g. Write a description for Villa Los Pinos targeting luxury buyers..."
              value={heroInput}
              onChange={e => setHeroInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleGenerate()}
            />
            <Button variant="primary" size="lg" icon={Sparkles} onClick={handleGenerate}>Generate</Button>
          </div>
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            {QUICK_CHIPS.map((s) => (
              <button
                key={s}
                onClick={() => openAICopilotWith(s)}
                className="px-3 py-1.5 rounded-pill bg-white/70 border border-white text-[12px] font-medium text-bloki-text-secondary hover:bg-white transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Tools grid */}
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {TOOLS.map((tool, i) => (
          <motion.div
            key={tool.id}
            className="bloki-card p-5 cursor-pointer hover:shadow-card-hover transition-all duration-300 group"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.05 }}
            whileHover={{ y: -2 }}
            onClick={() => openAICopilotFocus(tool.prompt)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${tool.color}-50`}>
                <tool.icon size={18} className={`text-${tool.color === 'primary' ? 'primary' : tool.color === 'secondary' ? 'secondary' : tool.color + '-600'}`} />
              </div>
              {tool.badge && (
                <span className="px-2 py-0.5 rounded-pill bg-primary-50 text-primary text-[10px] font-semibold">{tool.badge}</span>
              )}
            </div>
            <h3 className="text-[14px] font-semibold text-bloki-text-primary mb-1">{tool.label}</h3>
            <p className="text-[12px] text-bloki-text-secondary mb-4">{tool.desc}</p>
            <div className="flex items-center text-[12px] font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Try it <ArrowRight size={12} className="ml-1" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent prompts */}
      <div className="bloki-card p-5 lg:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-semibold font-heading">Recent Prompts</h2>
          <button onClick={() => toast('Prompt history cleared')} className="flex items-center gap-1.5 text-[12px] text-bloki-text-tertiary hover:text-bloki-text-secondary transition-colors">
            <RotateCcw size={12} /> Clear history
          </button>
        </div>
        <div className="space-y-1">
          {RECENT.map((r, i) => (
            <motion.button
              key={i}
              className="w-full flex items-center justify-between py-3 px-4 rounded-xl hover:bg-bloki-bg transition-colors cursor-pointer group text-left"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.04 }}
              onClick={() => openAICopilotWith(r.prompt)}
            >
              <div className="flex items-center gap-3">
                <Sparkles size={14} className="text-secondary flex-shrink-0" />
                <span className="text-[13px] text-bloki-text-primary group-hover:text-primary transition-colors">{r.prompt}</span>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-[11px] text-bloki-text-tertiary">{r.time}</span>
                <ArrowRight size={12} className="text-bloki-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
