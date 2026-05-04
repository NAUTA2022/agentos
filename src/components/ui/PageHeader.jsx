import { motion } from 'framer-motion'

export default function PageHeader({ title, subtitle, actions, children }) {
  return (
    <motion.div
      className="flex items-start justify-between mb-8"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div>
        <h1 className="text-h3 font-heading font-bold text-bloki-text-primary tracking-tight">{title}</h1>
        {subtitle && <p className="text-[15px] text-bloki-text-secondary mt-1">{subtitle}</p>}
        {children}
      </div>
      {actions && (
        <div className="flex items-center gap-3 flex-shrink-0">
          {actions}
        </div>
      )}
    </motion.div>
  )
}
