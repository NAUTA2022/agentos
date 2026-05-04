import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useMemo } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Format a number compactly for KPI display:
 *   2,840,000  → $2.84M
 *   284,000    → $284K
 *   3,400      → $3,400
 *   18.4       → 18.4%   (if decimals > 0)
 */
function formatCompact(n, prefix, suffix, decimals) {
  const abs = Math.abs(n)
  if (abs >= 1_000_000) return `${prefix}${(n / 1_000_000).toFixed(2)}M${suffix}`
  if (abs >= 100_000)   return `${prefix}${(n / 1_000).toFixed(0)}K${suffix}`
  if (decimals > 0)     return `${prefix}${n.toFixed(decimals)}${suffix}`
  return `${prefix}${Math.round(n).toLocaleString()}${suffix}`
}

function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 0 }) {
  const count = useMotionValue(0)
  const display = useTransform(count, (v) => formatCompact(v, prefix, suffix, decimals))

  useEffect(() => {
    const controls = animate(count, value, { duration: 1.2, ease: [0.16, 1, 0.3, 1] })
    return controls.stop
  }, [value])

  return <motion.span>{display}</motion.span>
}

export default function KPICard({
  label, value, change, prefix = '', suffix = '',
  icon: Icon, color = 'primary', decimals = 0, delay = 0,
}) {
  const isPositive = change > 0

  const colorMap = {
    primary:   { bg: 'bg-primary-50',   icon: 'text-primary',     border: 'border-primary-100' },
    secondary: { bg: 'bg-secondary-50', icon: 'text-secondary',   border: 'border-secondary-100' },
    emerald:   { bg: 'bg-emerald-50',   icon: 'text-emerald-600', border: 'border-emerald-100' },
    amber:     { bg: 'bg-amber-50',     icon: 'text-amber-600',   border: 'border-amber-100' },
    blue:      { bg: 'bg-blue-50',      icon: 'text-blue-600',    border: 'border-blue-100' },
    rose:      { bg: 'bg-rose-50',      icon: 'text-rose-600',    border: 'border-rose-100' },
  }
  const c = colorMap[color] || colorMap.primary

  // Determine font size based on how long the final formatted value is
  const formattedPreview = useMemo(
    () => formatCompact(value, prefix, suffix, decimals),
    [value, prefix, suffix, decimals]
  )
  const valueFontSize =
    formattedPreview.length <= 5  ? 'text-[26px]' :
    formattedPreview.length <= 7  ? 'text-[22px]' :
                                    'text-[18px]'

  return (
    <motion.div
      className="bloki-card p-4 lg:p-5 flex flex-col gap-3 hover:shadow-card-hover transition-shadow duration-300 cursor-default overflow-hidden min-w-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2 }}
    >
      {/* Icon + change badge */}
      <div className="flex items-start justify-between gap-2 min-w-0">
        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', c.bg)}>
          {Icon && <Icon size={16} className={c.icon} />}
        </div>
        <div className={cn(
          'flex items-center gap-1 px-2 py-1 rounded-pill text-[11px] font-semibold flex-shrink-0 whitespace-nowrap',
          isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
        )}>
          {isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {Math.abs(change)}%
        </div>
      </div>

      {/* Value + label */}
      <div className="min-w-0">
        <p className="text-[12px] text-bloki-text-tertiary font-medium mb-1 truncate">{label}</p>
        <p className={cn('font-heading font-bold text-bloki-text-primary leading-none tracking-tight truncate', valueFontSize)}>
          <AnimatedNumber value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
        </p>
      </div>
    </motion.div>
  )
}
