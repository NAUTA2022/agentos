import { cn, STATUS_COLORS } from '@/lib/utils'

export default function Badge({ status, children, size = 'md' }) {
  const colors = STATUS_COLORS[status] || { bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' }
  const label = children || status

  return (
    <span className={cn(
      'bloki-badge',
      colors.bg,
      colors.text,
      size === 'sm' && 'text-[11px] px-2 py-0.5',
    )}>
      <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', colors.dot)} />
      <span className="capitalize">{label}</span>
    </span>
  )
}
