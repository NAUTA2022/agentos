import { motion, AnimatePresence } from 'framer-motion'

export default function Modal({ open, onClose, title, subtitle, children, footer, size = 'md' }) {
  const sizes = { sm: 'sm:max-w-md', md: 'sm:max-w-lg', lg: 'sm:max-w-2xl', xl: 'sm:max-w-3xl' }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            className={`relative bg-white sm:rounded-card shadow-float w-full ${sizes[size]} max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col rounded-t-[28px]`}
            initial={{ scale: 0.94, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            {/* Drag handle mobile */}
            <div className="sm:hidden flex justify-center pt-3 pb-1 flex-shrink-0">
              <div className="w-10 h-1 rounded-full bg-bloki-border-md" />
            </div>

            {/* Header */}
            {(title || subtitle) && (
              <div className="px-6 pt-5 pb-4 border-b border-bloki-border flex-shrink-0">
                {title && <h2 className="text-[18px] font-heading font-bold text-bloki-text-primary">{title}</h2>}
                {subtitle && <p className="text-[13px] text-bloki-text-secondary mt-0.5">{subtitle}</p>}
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className="px-6 py-4 border-t border-bloki-border flex-shrink-0">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
