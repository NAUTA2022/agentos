import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value)
}

export function formatPercent(value) {
  return `${value > 0 ? '+' : ''}${value}%`
}

export function formatDate(date, format = 'short') {
  const d = typeof date === 'string' ? new Date(date) : date
  if (format === 'short') return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  if (format === 'full') return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  if (format === 'relative') {
    const now = new Date()
    const diff = Math.floor((now - d) / 1000)
    if (diff < 60) return 'just now'
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return `${Math.floor(diff / 86400)}d ago`
  }
  return d.toLocaleDateString()
}

export function truncate(str, n) {
  return str.length > n ? str.substr(0, n - 1) + '…' : str
}

export function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export function randomId() {
  return Math.random().toString(36).substr(2, 9)
}

export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export const STATUS_COLORS = {
  active: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  inactive: { bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
  pending: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  sold: { bg: 'bg-primary-50', text: 'text-primary-700', dot: 'bg-primary' },
  rented: { bg: 'bg-secondary-50', text: 'text-secondary-700', dot: 'bg-secondary' },
  lead: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  qualified: { bg: 'bg-violet-50', text: 'text-violet-700', dot: 'bg-violet-500' },
  proposal: { bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-orange-500' },
  negotiation: { bg: 'bg-rose-50', text: 'text-rose-700', dot: 'bg-rose-500' },
  closed: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  lost: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
}
