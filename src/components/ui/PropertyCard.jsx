import { motion } from 'framer-motion'
import { MapPin, Eye, Users, BedDouble, Bath, Maximize2 } from 'lucide-react'
import Badge from './Badge'
import { formatCurrency } from '@/lib/utils'

export default function PropertyCard({ property, delay = 0, onClick }) {
  const fallbackImg = `https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80`

  return (
    <motion.div
      className="bloki-card overflow-hidden group hover:shadow-card-hover transition-shadow duration-300 cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-48 bg-bloki-bg">
        <motion.img
          src={property.image || fallbackImg}
          alt={property.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onError={(e) => { e.target.src = fallbackImg }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-3 left-3"><Badge status={property.status} size="sm" /></div>
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-pill bg-white/90 backdrop-blur-sm text-[11px] font-medium text-bloki-text-primary">{property.type}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3">
          <h3 className="text-[15px] font-semibold text-bloki-text-primary font-heading leading-snug truncate">{property.title}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin size={12} className="text-bloki-text-tertiary flex-shrink-0" />
            <span className="text-[12px] text-bloki-text-tertiary truncate">{property.location}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-[12px] text-bloki-text-secondary"><BedDouble size={13} className="text-bloki-text-tertiary" />{property.bedrooms} bed</div>
          <div className="flex items-center gap-1.5 text-[12px] text-bloki-text-secondary"><Bath size={13} className="text-bloki-text-tertiary" />{property.bathrooms} bath</div>
          <div className="flex items-center gap-1.5 text-[12px] text-bloki-text-secondary"><Maximize2 size={13} className="text-bloki-text-tertiary" />{property.area} m²</div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] text-bloki-text-tertiary mb-0.5">Price</p>
            <p className="text-[18px] font-heading font-bold text-bloki-text-primary tracking-tight">{formatCurrency(property.price, 'MXN')}</p>
          </div>
          <div className="flex items-center gap-3 text-[12px] text-bloki-text-tertiary">
            <div className="flex items-center gap-1"><Eye size={12} />{property.views}</div>
            <div className="flex items-center gap-1"><Users size={12} />{property.leads}</div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-bloki-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[10px] font-semibold">{property.agent?.charAt(0)}</div>
            <span className="text-[12px] text-bloki-text-secondary">{property.agent}</span>
          </div>
          <span className="text-[11px] text-bloki-text-tertiary">{property.daysOnMarket}d on market</span>
        </div>
      </div>
    </motion.div>
  )
}
