import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-600 shadow-sm hover:shadow-glow-primary',
  secondary: 'bg-bloki-bg text-bloki-text-primary border border-bloki-border hover:bg-white hover:shadow-soft',
  ghost: 'text-bloki-text-secondary hover:bg-bloki-bg hover:text-bloki-text-primary',
  danger: 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-100',
  success: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-100',
  ai: 'bg-secondary text-white hover:bg-secondary-600 shadow-sm hover:shadow-glow-secondary',
}

const sizes = {
  xs: 'px-3 py-1.5 text-[12px] rounded-lg',
  sm: 'px-4 py-2 text-[13px] rounded-xl',
  md: 'px-5 py-2.5 text-[14px] rounded-xl',
  lg: 'px-6 py-3 text-[15px] rounded-pill',
  xl: 'px-8 py-4 text-[16px] rounded-pill',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  icon: Icon,
  iconRight: IconRight,
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-250 disabled:opacity-50 disabled:cursor-not-allowed select-none',
        variants[variant],
        sizes[size],
        className
      )}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled ? 1 : 1.01 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ duration: 0.15 }}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : Icon && <Icon size={size === 'xs' ? 12 : size === 'sm' ? 14 : 15} />}
      {children}
      {IconRight && !loading && <IconRight size={14} />}
    </motion.button>
  )
}
