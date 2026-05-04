import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function LoginPage() {
  const [email, setEmail] = useState('alejandro@bloki.io')
  const [password, setPassword] = useState('••••••••')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    navigate('/app/dashboard')
  }

  return (
    <div className="min-h-screen bg-bloki-bg flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 bg-bloki-text-primary relative overflow-hidden items-center justify-center p-16">
        <div className="orb w-[500px] h-[500px] bg-primary/20 -top-40 -right-20" />
        <div className="orb w-[400px] h-[400px] bg-secondary/15 -bottom-32 -left-20" />
        <div className="relative text-center text-white max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary mx-auto mb-8 flex items-center justify-center shadow-glow-primary">
            <svg width="28" height="28" viewBox="0 0 18 18" fill="none">
              <rect x="2" y="2" width="5.5" height="7.5" rx="1.5" fill="white"/>
              <rect x="10.5" y="2" width="5.5" height="5.5" rx="1.5" fill="white" opacity="0.7"/>
              <rect x="2" y="12" width="14" height="4" rx="1.5" fill="white" opacity="0.5"/>
            </svg>
          </div>
          <h2 className="text-[32px] font-heading font-bold mb-4">The platform your agency deserves</h2>
          <p className="text-white/60 text-[16px] leading-relaxed">Properties, CRM, contracts and AI — all in one place.</p>
          <div className="mt-10 flex flex-col gap-3">
            {['AI-powered listing descriptions', 'Visual CRM pipeline', 'Smart contract wizard', 'Real-time analytics'].map((f) => (
              <div key={f} className="flex items-center gap-3 text-[14px] text-white/70">
                <div className="w-5 h-5 rounded-full bg-primary/30 flex items-center justify-center"><svg viewBox="0 0 16 16" fill="none" className="w-3 h-3"><path d="M3 8l3.5 3.5L13 5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 lg:max-w-lg flex items-center justify-center p-8">
        <motion.div className="w-full max-w-sm" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center"><svg width="14" height="14" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="5.5" height="7.5" rx="1.5" fill="white"/><rect x="10.5" y="2" width="5.5" height="5.5" rx="1.5" fill="white" opacity="0.7"/><rect x="2" y="12" width="14" height="4" rx="1.5" fill="white" opacity="0.5"/></svg></div>
            <span className="text-[18px] font-heading font-bold">BLOKI</span>
          </div>

          <h1 className="text-[28px] font-heading font-bold text-bloki-text-primary mb-2">Welcome back</h1>
          <p className="text-bloki-text-secondary mb-8">Sign in to your workspace</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
                <input type="email" className="bloki-input w-full pl-11 text-[15px]" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@agency.com" />
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-bloki-text-tertiary uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-bloki-text-tertiary" />
                <input type={showPass ? 'text' : 'password'} className="bloki-input w-full pl-11 pr-11 text-[15px]" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-bloki-text-tertiary hover:text-bloki-text-secondary">
                  {showPass ? <EyeOff size={15}/> : <Eye size={15}/>}
                </button>
              </div>
            </div>
            <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
              Sign in to BLOKI
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-bloki-border text-center">
            <p className="text-[13px] text-bloki-text-tertiary">Don't have an account? <Link to="/" className="text-primary font-medium hover:text-primary-600 transition-colors">Start free trial</Link></p>
          </div>

          <div className="mt-4 p-4 rounded-xl bg-secondary-50 border border-secondary-100 text-center">
            <p className="text-[12px] text-secondary font-medium">Demo: click "Sign in" to enter the platform →</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
