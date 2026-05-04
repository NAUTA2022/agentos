import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Building2, Users, Sparkles, BarChart3, FileText,
  Check, Star, ChevronDown, Zap, Shield, Globe, MessageSquare,
  Play, TrendingUp, DollarSign
} from 'lucide-react'

const FEATURES = [
  { icon: Building2, title: 'Property Management', desc: 'Full MLS-grade listing management with AI-generated descriptions, virtual tours, and lead tracking.' },
  { icon: Users, title: 'CRM Pipeline', desc: 'Visual Kanban pipeline to manage your client relationships from first contact to closing.' },
  { icon: Sparkles, title: 'AI Copilot', desc: 'Built-in AI that writes descriptions, scores leads, creates reports, and answers questions about your portfolio.' },
  { icon: FileText, title: 'Smart Contracts', desc: '6-step contract wizard with digital signatures, automatic reminders and version history.' },
  { icon: BarChart3, title: 'Analytics Suite', desc: 'Real-time performance dashboards with revenue forecasting and team leaderboards.' },
  { icon: MessageSquare, title: 'Unified Inbox', desc: 'All client conversations in one place. WhatsApp, email, and calls — fully logged.' },
]

const METRICS = [
  { value: '2,400+', label: 'Active Agents' },
  { value: '$4.2B', label: 'Portfolio Managed' },
  { value: '94%', label: 'Close Rate Improvement' },
  { value: '18min', label: 'Avg Time Saved/Day' },
]

const TESTIMONIALS = [
  { name: 'Gabriela Torres', role: 'Agency Director, CDMX', text: 'BLOKI transformed how our 20-agent team works. The AI descriptions alone save us 3 hours a week.', rating: 5 },
  { name: 'Carlos Mendizábal', role: 'Independent Broker', text: 'The CRM pipeline is the best I\'ve used. Coming from Salesforce, this is 10x simpler and more visual.', rating: 5 },
  { name: 'Ana Ramírez', role: 'Portfolio Manager', text: 'Having rent management, contracts, and AI in one platform is a game changer. Nothing else comes close.', rating: 5 },
]

const PLANS = [
  { name: 'Starter', price: 29, features: ['3 Agents', '50 Properties', 'CRM Pipeline', 'Basic Analytics', '250 AI Credits/mo'], popular: false },
  { name: 'Pro', price: 89, features: ['10 Agents', '250 Properties', 'All modules', 'Advanced Analytics', '1,000 AI Credits/mo', 'Priority support'], popular: true },
  { name: 'Enterprise', price: 'Custom', features: ['Unlimited Agents', 'Unlimited Properties', 'White-label', 'Dedicated Account Manager', 'Custom AI fine-tuning', 'SLA 99.9%'], popular: false },
]

function NavBar() {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-8 bg-white/80 backdrop-blur-md"
      style={{ borderBottom: '1px solid rgba(20,20,20,0.06)' }}
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow-primary">
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <rect x="2" y="2" width="5.5" height="7.5" rx="1.5" fill="white"/>
            <rect x="10.5" y="2" width="5.5" height="5.5" rx="1.5" fill="white" opacity="0.7"/>
            <rect x="2" y="12" width="14" height="4" rx="1.5" fill="white" opacity="0.5"/>
          </svg>
        </div>
        <span className="text-[18px] font-heading font-800 tracking-tight" style={{ fontWeight: 800 }}>BLOKI</span>
      </div>

      <div className="hidden md:flex items-center gap-6 text-[14px] text-bloki-text-secondary">
        {['Features', 'Pricing', 'Use Cases', 'Enterprise'].map(item => (
          <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-bloki-text-primary transition-colors">{item}</a>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Link to="/app/dashboard" className="text-[14px] font-medium text-bloki-text-secondary hover:text-bloki-text-primary transition-colors">Sign in</Link>
        <Link to="/app/dashboard">
          <motion.button className="bloki-btn-primary text-[14px] py-2.5 px-5" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            Start Free Trial
          </motion.button>
        </Link>
      </div>
    </motion.nav>
  )
}

export default function LandingPage() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <div className="min-h-screen bg-bloki-bg overflow-x-hidden">
      <NavBar />

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div className="orb w-[600px] h-[600px] bg-primary/6 -top-48 -right-48" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 8, repeat: Infinity }} />
          <motion.div className="orb w-[500px] h-[500px] bg-secondary/6 -bottom-32 -left-32" animate={{ scale: [1.05, 1, 1.05] }} transition={{ duration: 10, repeat: Infinity }} />
          <div className="absolute inset-0 bg-gradient-mesh" />
        </div>

        <motion.div className="relative text-center px-6 max-w-5xl mx-auto" style={{ y: heroY, opacity: heroOpacity }}>
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-white border border-bloki-border shadow-soft mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles size={13} className="text-secondary" />
            <span className="text-[13px] font-medium text-bloki-text-secondary">Now with AI Copilot — Claude 3.5 Powered</span>
            <ArrowRight size={12} className="text-primary" />
          </motion.div>

          <motion.h1
            className="text-h1 font-heading font-bold text-bloki-text-primary mb-6 text-balance"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Real estate management<br />
            <span className="text-gradient-primary">reimagined for modern agencies</span>
          </motion.h1>

          <motion.p
            className="text-[20px] text-bloki-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Properties, CRM, contracts, rent management and AI — all in one platform that feels like it was built by a startup with taste.
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-4 flex-wrap"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/app/dashboard">
              <motion.button
                className="flex items-center gap-2.5 px-8 py-4 rounded-pill bg-primary text-white font-semibold text-[16px] shadow-glow-primary transition-all"
                whileHover={{ scale: 1.03, boxShadow: '0 20px 60px rgba(255,90,31,0.25)' }}
                whileTap={{ scale: 0.98 }}
              >
                Start Free Trial
                <ArrowRight size={17} />
              </motion.button>
            </Link>
            <Link to="/app/dashboard">
              <motion.button
                className="flex items-center gap-2.5 px-8 py-4 rounded-pill bg-white border border-bloki-border text-bloki-text-primary font-semibold text-[16px] shadow-soft"
                whileHover={{ scale: 1.02, boxShadow: '0 20px 60px rgba(0,0,0,0.08)' }}
                whileTap={{ scale: 0.98 }}
              >
                <Play size={15} className="text-primary" />
                See Live Demo
              </motion.button>
            </Link>
          </motion.div>

          {/* Floating app mockup */}
          <motion.div
            className="mt-20 relative mx-auto max-w-5xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-white rounded-[28px] shadow-float border border-bloki-border overflow-hidden">
              {/* Fake browser bar */}
              <div className="h-10 bg-bloki-bg flex items-center gap-2 px-4 border-b border-bloki-border">
                <div className="flex gap-1.5">
                  {['#FF5F57','#FEBC2E','#28C840'].map(c => <span key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />)}
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-5 bg-bloki-border rounded-lg mx-auto max-w-xs flex items-center justify-center"><span className="text-[10px] text-bloki-text-tertiary">app.bloki.io/dashboard</span></div>
                </div>
              </div>
              {/* Dashboard preview */}
              <div className="flex h-64">
                {/* Mini sidebar */}
                <div className="w-14 bg-white border-r border-bloki-border flex flex-col items-center py-3 gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center"><svg width="12" height="12" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="5.5" height="7.5" rx="1.5" fill="white"/><rect x="10.5" y="2" width="5.5" height="5.5" rx="1.5" fill="white" opacity="0.7"/><rect x="2" y="12" width="14" height="4" rx="1.5" fill="white" opacity="0.5"/></svg></div>
                  {[BarChart3, Building2, Users, FileText].map((I, idx) => <div key={idx} className={`w-8 h-8 rounded-xl flex items-center justify-center ${idx===0?'bg-primary-50':''}`}><I size={13} className={idx===0?'text-primary':'text-bloki-text-tertiary'}/></div>)}
                </div>
                {/* Content */}
                <div className="flex-1 bg-bloki-bg p-4 grid grid-cols-3 gap-3 content-start">
                  {[['Revenue', '$2.84M', '+18%', 'primary'], ['Listings', '47', '+5%', 'blue'], ['Closed', '23', '-2%', 'emerald']].map(([l,v,c,col]) => (
                    <div key={l} className="bg-white rounded-2xl p-3 shadow-soft">
                      <p className="text-[9px] text-bloki-text-tertiary">{l}</p>
                      <p className="text-[14px] font-bold font-heading text-bloki-text-primary mt-0.5">{v}</p>
                      <p className={`text-[9px] font-semibold text-${col === 'primary' ? 'primary' : col === 'blue' ? 'blue-600' : 'emerald-600'}`}>{c}</p>
                    </div>
                  ))}
                  <div className="col-span-2 bg-white rounded-2xl p-3 shadow-soft">
                    <p className="text-[9px] text-bloki-text-tertiary mb-2">Revenue</p>
                    <div className="flex items-end gap-1 h-10">
                      {[30,50,40,60,75,55,80,70,90,85,100,92].map((h,i) => <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `rgba(255,90,31,${0.3+i*0.05})` }}/>)}
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-3 shadow-soft">
                    <p className="text-[9px] text-bloki-text-tertiary mb-2">Sources</p>
                    <div className="space-y-1">
                      {[['IG', 38],['Ref', 28],['Web', 18]].map(([l,v]) => (
                        <div key={l} className="flex items-center gap-1"><span className="text-[8px] text-bloki-text-tertiary w-6">{l}</span><div className="flex-1 h-1.5 bg-bloki-bg rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${v}%` }}/></div></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <motion.div className="absolute -left-12 top-8 bg-white rounded-2xl shadow-float border border-bloki-border p-3.5 w-48" animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center"><TrendingUp size={12} className="text-emerald-600"/></div>
                <span className="text-[11px] font-semibold text-bloki-text-primary">Deal Closed</span>
              </div>
              <p className="text-[10px] text-bloki-text-secondary">Penthouse 42A · $4.2M MXN</p>
            </motion.div>

            <motion.div className="absolute -right-10 top-16 bg-white rounded-2xl shadow-float border border-bloki-border p-3.5 w-44" animate={{ y: [0, 6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg bg-secondary-50 flex items-center justify-center"><Sparkles size={12} className="text-secondary"/></div>
                <span className="text-[11px] font-semibold text-bloki-text-primary">AI Generated</span>
              </div>
              <p className="text-[10px] text-bloki-text-secondary">Property description ready</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Metrics */}
      <section className="py-20 bg-white" style={{ borderTop: '1px solid rgba(20,20,20,0.06)' }}>
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {METRICS.map((m, i) => (
              <motion.div key={m.label} className="text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <p className="text-[40px] font-heading font-bold text-bloki-text-primary tracking-tight">{m.value}</p>
                <p className="text-[14px] text-bloki-text-secondary mt-1">{m.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-primary-50 text-primary text-[13px] font-semibold mb-4">
              <Zap size={12} /> Everything you need
            </span>
            <h2 className="text-h2 font-heading font-bold text-bloki-text-primary mb-4">One platform, infinite possibilities</h2>
            <p className="text-[18px] text-bloki-text-secondary max-w-2xl mx-auto">Every tool a modern real estate agency needs, beautifully integrated and powered by AI.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                className="bloki-card p-6 hover:shadow-card-hover transition-all duration-300 group cursor-default"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:shadow-glow-primary transition-all duration-300">
                  <f.icon size={20} className="text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-[16px] font-semibold font-heading text-bloki-text-primary mb-2">{f.title}</h3>
                <p className="text-[14px] text-bloki-text-secondary leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-8 bg-white" style={{ borderTop: '1px solid rgba(20,20,20,0.06)', borderBottom: '1px solid rgba(20,20,20,0.06)' }}>
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-h2 font-heading font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-[18px] text-bloki-text-secondary">Start free. Scale as you grow.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                className={`rounded-card p-8 relative ${plan.popular ? 'bg-bloki-text-primary text-white shadow-float' : 'bg-white border border-bloki-border shadow-soft'}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-pill bg-primary text-white text-[12px] font-bold shadow-glow-primary">Most Popular</span>
                )}
                <p className={`text-[14px] font-semibold mb-2 ${plan.popular ? 'text-white/70' : 'text-bloki-text-secondary'}`}>{plan.name}</p>
                <div className="mb-6">
                  {typeof plan.price === 'number' ? (
                    <><span className={`text-[42px] font-heading font-bold ${plan.popular ? 'text-white' : 'text-bloki-text-primary'}`}>${plan.price}</span><span className={plan.popular ? 'text-white/60' : 'text-bloki-text-tertiary'}>/mo</span></>
                  ) : (
                    <span className={`text-[42px] font-heading font-bold ${plan.popular ? 'text-white' : 'text-bloki-text-primary'}`}>{plan.price}</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-[14px]">
                      <Check size={15} className={plan.popular ? 'text-primary-300' : 'text-primary'} />
                      <span className={plan.popular ? 'text-white/80' : 'text-bloki-text-secondary'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/app/dashboard">
                  <motion.button
                    className={`w-full py-3.5 rounded-pill font-semibold text-[15px] transition-all ${plan.popular ? 'bg-primary text-white hover:bg-primary-400' : 'bg-bloki-bg text-bloki-text-primary hover:bg-bloki-bg border border-bloki-border hover:border-bloki-border-md'}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {typeof plan.price === 'number' ? 'Start Free Trial' : 'Contact Sales'}
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-h2 font-heading font-bold mb-4">Loved by top agencies</h2>
            <p className="text-[18px] text-bloki-text-secondary">Don't take our word for it.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} className="bloki-card p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }}>
                <div className="flex gap-0.5 mb-4">{Array(t.rating).fill(0).map((_, j) => <Star key={j} size={14} className="text-amber-400 fill-amber-400" />)}</div>
                <p className="text-[14px] text-bloki-text-secondary leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[12px] font-semibold">{t.name.charAt(0)}</div>
                  <div><p className="text-[13px] font-semibold text-bloki-text-primary">{t.name}</p><p className="text-[11px] text-bloki-text-tertiary">{t.role}</p></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="rounded-card p-16 text-center bg-bloki-text-primary relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-mesh opacity-30" />
            <div className="orb w-64 h-64 bg-primary/20 -top-20 -right-20" />
            <div className="orb w-48 h-48 bg-secondary/15 -bottom-16 -left-16" />
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-primary mx-auto mb-6 flex items-center justify-center shadow-glow-primary">
                <Sparkles size={28} className="text-white" />
              </div>
              <h2 className="text-h2 font-heading font-bold text-white mb-4">Ready to transform your agency?</h2>
              <p className="text-[18px] text-white/70 mb-10">Join 2,400+ agents already using BLOKI. No credit card required.</p>
              <Link to="/app/dashboard">
                <motion.button
                  className="inline-flex items-center gap-2.5 px-10 py-4 rounded-pill bg-primary text-white font-semibold text-[16px] shadow-glow-primary"
                  whileHover={{ scale: 1.04, boxShadow: '0 24px 80px rgba(255,90,31,0.35)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Free Trial — No credit card <ArrowRight size={18} />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-bloki-border">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center"><svg width="13" height="13" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="5.5" height="7.5" rx="1.5" fill="white"/><rect x="10.5" y="2" width="5.5" height="5.5" rx="1.5" fill="white" opacity="0.7"/><rect x="2" y="12" width="14" height="4" rx="1.5" fill="white" opacity="0.5"/></svg></div>
            <span className="text-[15px] font-heading font-bold">BLOKI</span>
          </div>
          <p className="text-[13px] text-bloki-text-tertiary">© 2024 BLOKI Technologies. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[13px] text-bloki-text-tertiary">
            {['Privacy', 'Terms', 'Security'].map(l => <a key={l} href="#" className="hover:text-bloki-text-secondary transition-colors">{l}</a>)}
          </div>
        </div>
      </footer>
    </div>
  )
}
