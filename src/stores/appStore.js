import { create } from 'zustand'
import {
  MOCK_PROPERTIES, MOCK_CLIENTS, MOCK_TASKS,
  MOCK_KANBAN_COLUMNS, MOCK_NOTIFICATIONS,
  MOCK_LEASES, MOCK_CALENDAR_EVENTS, MOCK_TENANTS
} from '@/lib/mockData'

export const useAppStore = create((set, get) => ({
  properties: MOCK_PROPERTIES,
  clients: MOCK_CLIENTS,
  tasks: MOCK_TASKS,
  kanbanColumns: MOCK_KANBAN_COLUMNS,
  notifications: MOCK_NOTIFICATIONS,
  leases: MOCK_LEASES,
  calendarEvents: MOCK_CALENDAR_EVENTS,
  tenants: MOCK_TENANTS,

  // Properties
  addProperty: (property) => set((s) => ({ properties: [{ ...property, id: `p${Date.now()}`, views: 0, leads: 0, daysOnMarket: 0 }, ...s.properties] })),
  updateProperty: (id, data) => set((s) => ({ properties: s.properties.map((p) => p.id === id ? { ...p, ...data } : p) })),
  deleteProperty: (id) => set((s) => ({ properties: s.properties.filter((p) => p.id !== id) })),

  // Clients
  addClient: (client) => set((s) => ({ clients: [client, ...s.clients] })),
  updateClient: (id, data) => set((s) => ({ clients: s.clients.map((c) => c.id === id ? { ...c, ...data } : c) })),

  // Tasks
  toggleTask: (id) => set((s) => ({
    tasks: s.tasks.map((t) => t.id === id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t)
  })),
  addTask: (task) => set((s) => ({ tasks: [{ ...task, id: `t${Date.now()}`, status: 'pending' }, ...s.tasks] })),
  deleteTask: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

  // Kanban
  moveCard: (cardId, fromColumnId, toColumnId) => set((s) => {
    const cols = JSON.parse(JSON.stringify(s.kanbanColumns))
    const fromCol = cols.find((c) => c.id === fromColumnId)
    const toCol = cols.find((c) => c.id === toColumnId)
    if (!fromCol || !toCol) return s
    const cardIndex = fromCol.cards.findIndex((c) => c.id === cardId)
    if (cardIndex === -1) return s
    const [card] = fromCol.cards.splice(cardIndex, 1)
    toCol.cards.push(card)
    return { kanbanColumns: cols }
  }),
  addKanbanCard: (columnId, card) => set((s) => ({
    kanbanColumns: s.kanbanColumns.map((col) =>
      col.id === columnId ? { ...col, cards: [{ ...card, id: `k${Date.now()}` }, ...col.cards] } : col
    )
  })),
  deleteKanbanCard: (cardId) => set((s) => ({
    kanbanColumns: s.kanbanColumns.map((col) => ({
      ...col, cards: col.cards.filter((c) => c.id !== cardId)
    }))
  })),
  // Full columns replace — used by drag-and-drop to persist reordering
  updateKanbanColumns: (cols) => set({ kanbanColumns: cols }),

  // Leases
  addLease: (lease) => set((s) => ({ leases: [{ ...lease, id: `r${Date.now()}` }, ...s.leases] })),
  updateLease: (id, data) => set((s) => ({ leases: s.leases.map((l) => l.id === id ? { ...l, ...data } : l) })),

  // Calendar events
  addCalendarEvent: (event) => set((s) => ({ calendarEvents: [...s.calendarEvents, { ...event, id: `e${Date.now()}` }] })),
  deleteCalendarEvent: (id) => set((s) => ({ calendarEvents: s.calendarEvents.filter((e) => e.id !== id) })),

  // Tenants (admin)
  addTenant: (tenant) => set((s) => ({ tenants: [{ ...tenant, id: `ten${Date.now()}`, agents: 0, properties: 0, aiCredits: 100, storage: '0 GB', revenue: 0, createdAt: new Date().toISOString().split('T')[0] }, ...s.tenants] })),
  updateTenant: (id, data) => set((s) => ({ tenants: s.tenants.map((t) => t.id === id ? { ...t, ...data } : t) })),

  // Notifications
  markNotificationRead: (id) => set((s) => ({ notifications: s.notifications.map((n) => n.id === id ? { ...n, read: true } : n) })),
  markAllRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
  addNotification: (notif) => set((s) => ({ notifications: [{ ...notif, id: `n${Date.now()}`, read: false, time: 'Just now' }, ...s.notifications] })),

  unreadCount: () => get().notifications.filter((n) => !n.read).length,
}))
