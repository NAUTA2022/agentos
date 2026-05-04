export const MOCK_USER = {
  id: 'usr_1',
  name: 'Alejandro Reyes',
  email: 'alejandro@bloki.io',
  avatar: null,
  role: 'Agent',
  plan: 'Pro',
  aiCredits: 847,
  workspace: 'Reyes & Associates',
}

export const MOCK_PROPERTIES = [
  { id: 'p1', title: 'Penthouse 42A — Polanco', type: 'Penthouse', status: 'active', price: 4200000, area: 320, bedrooms: 4, bathrooms: 3, location: 'Polanco, CDMX', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80', agent: 'Alejandro Reyes', views: 284, leads: 12, daysOnMarket: 14 },
  { id: 'p2', title: 'Villa Los Pinos — Lomas', type: 'House', status: 'pending', price: 8900000, area: 680, bedrooms: 6, bathrooms: 5, location: 'Lomas de Chapultepec', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80', agent: 'Sofia Martinez', views: 512, leads: 28, daysOnMarket: 8 },
  { id: 'p3', title: 'Studio Reforma 222', type: 'Studio', status: 'rented', price: 28000, area: 65, bedrooms: 1, bathrooms: 1, location: 'Paseo de la Reforma', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80', agent: 'Carlos López', views: 923, leads: 41, daysOnMarket: 3 },
  { id: 'p4', title: 'Torre Ángel PH-3', type: 'Penthouse', status: 'active', price: 12500000, area: 520, bedrooms: 5, bathrooms: 4, location: 'Ángel de la Independencia', image: 'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=800&q=80', agent: 'Alejandro Reyes', views: 187, leads: 7, daysOnMarket: 22 },
  { id: 'p5', title: 'Departamento Santa Fe 8B', type: 'Apartment', status: 'sold', price: 3100000, area: 145, bedrooms: 3, bathrooms: 2, location: 'Santa Fe, CDMX', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80', agent: 'Ana Torres', views: 1240, leads: 67, daysOnMarket: 31 },
  { id: 'p6', title: 'Casa Colonial — Coyoacán', type: 'House', status: 'active', price: 5600000, area: 390, bedrooms: 4, bathrooms: 3, location: 'Coyoacán, CDMX', image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80', agent: 'Sofia Martinez', views: 341, leads: 19, daysOnMarket: 17 },
]

export const MOCK_CLIENTS = [
  { id: 'c1', name: 'Roberto Mendoza', email: 'r.mendoza@corp.mx', phone: '+52 55 1234 5678', status: 'qualified', budget: 5000000, type: 'Buyer', properties: 3, lastContact: '2024-11-12', score: 92, avatar: null, source: 'Referral' },
  { id: 'c2', name: 'Isabella Vargas', email: 'i.vargas@gmail.com', phone: '+52 55 9876 5432', status: 'lead', budget: 28000, type: 'Renter', properties: 1, lastContact: '2024-11-14', score: 68, avatar: null, source: 'Instagram' },
  { id: 'c3', name: 'Miguel Ángel Castro', email: 'mcastro@empresa.com', phone: '+52 55 5555 4444', status: 'proposal', budget: 12000000, type: 'Investor', properties: 7, lastContact: '2024-11-10', score: 97, avatar: null, source: 'LinkedIn' },
  { id: 'c4', name: 'Carmen Elizondo', email: 'ce@hotmail.com', phone: '+52 55 3333 2222', status: 'negotiation', budget: 3500000, type: 'Buyer', properties: 2, lastContact: '2024-11-15', score: 84, avatar: null, source: 'Website' },
  { id: 'c5', name: 'Fernando Ochoa', email: 'fochoa@gmail.com', phone: '+52 55 7777 8888', status: 'closed', budget: 2800000, type: 'Buyer', properties: 1, lastContact: '2024-11-09', score: 100, avatar: null, source: 'Referral' },
  { id: 'c6', name: 'Patricia Luna', email: 'patricia.luna@corp.mx', phone: '+52 55 1111 9999', status: 'lead', budget: 45000, type: 'Renter', properties: 0, lastContact: '2024-11-15', score: 45, avatar: null, source: 'Facebook' },
]

export const MOCK_KPI = {
  totalRevenue: { value: 2840000, change: 18.4, label: 'Total Revenue' },
  activeListings: { value: 47, change: 5.2, label: 'Active Listings' },
  totalClients: { value: 284, change: 12.7, label: 'Total Clients' },
  closedDeals: { value: 23, change: -2.1, label: 'Closed Deals' },
  avgDaysOnMarket: { value: 18, change: -8.3, label: 'Avg Days on Market' },
  conversionRate: { value: 34.2, change: 3.1, label: 'Conversion Rate' },
}

export const MOCK_KANBAN_COLUMNS = [
  {
    id: 'lead', title: 'New Leads', color: '#3B82F6',
    cards: [
      { id: 'k1', client: 'Ana García', property: 'Penthouse Polanco', value: 4200000, days: 2, agent: 'Alejandro R.', priority: 'high' },
      { id: 'k2', client: 'Juan Torres', property: 'Studio Reforma', value: 28000, days: 1, agent: 'Sofia M.', priority: 'medium' },
      { id: 'k3', client: 'Laura Sánchez', property: 'Villa Lomas', value: 8900000, days: 3, agent: 'Carlos L.', priority: 'high' },
    ]
  },
  {
    id: 'qualified', title: 'Qualified', color: '#8B5CF6',
    cards: [
      { id: 'k4', client: 'Roberto M.', property: 'Casa Coyoacán', value: 5600000, days: 7, agent: 'Alejandro R.', priority: 'high' },
      { id: 'k5', client: 'Carmen E.', property: 'Depto Santa Fe', value: 3100000, days: 5, agent: 'Ana T.', priority: 'medium' },
    ]
  },
  {
    id: 'proposal', title: 'Proposal', color: '#F59E0B',
    cards: [
      { id: 'k6', client: 'Miguel C.', property: 'Torre Ángel PH', value: 12500000, days: 12, agent: 'Alejandro R.', priority: 'high' },
      { id: 'k7', client: 'Patricia L.', property: 'Studio Reforma', value: 28000, days: 8, agent: 'Sofia M.', priority: 'low' },
    ]
  },
  {
    id: 'negotiation', title: 'Negotiation', color: '#EF4444',
    cards: [
      { id: 'k8', client: 'Fernando O.', property: 'Penthouse 42A', value: 4200000, days: 18, agent: 'Carlos L.', priority: 'high' },
    ]
  },
  {
    id: 'closed', title: 'Closed Won', color: '#10B981',
    cards: [
      { id: 'k9', client: 'Daniela V.', property: 'Depto Santa Fe', value: 3100000, days: 31, agent: 'Alejandro R.', priority: 'medium' },
      { id: 'k10', client: 'Héctor M.', property: 'Villa Lomas', value: 8900000, days: 28, agent: 'Ana T.', priority: 'high' },
    ]
  }
]

export const MOCK_TASKS = [
  { id: 't1', title: 'Follow up with Roberto Mendoza', priority: 'high', due: '2024-11-16', status: 'pending', property: 'Casa Coyoacán', client: 'Roberto Mendoza' },
  { id: 't2', title: 'Schedule property visit — Torre Ángel', priority: 'high', due: '2024-11-16', status: 'pending', property: 'Torre Ángel PH-3', client: 'Miguel Ángel Castro' },
  { id: 't3', title: 'Send contract draft to Carmen', priority: 'medium', due: '2024-11-17', status: 'in_progress', property: 'Depto Santa Fe 8B', client: 'Carmen Elizondo' },
  { id: 't4', title: 'Upload photos — Villa Los Pinos', priority: 'low', due: '2024-11-18', status: 'pending', property: 'Villa Los Pinos', client: null },
  { id: 't5', title: 'Review lease agreement renewal', priority: 'medium', due: '2024-11-15', status: 'completed', property: 'Studio Reforma 222', client: 'Patricia Luna' },
  { id: 't6', title: 'AI property description — Penthouse 42A', priority: 'low', due: '2024-11-19', status: 'pending', property: 'Penthouse 42A', client: null },
]

export const MOCK_NOTIFICATIONS = [
  { id: 'n1', type: 'lead', title: 'New lead: Ana García', message: 'Interested in Penthouse Polanco via Instagram', time: '5m ago', read: false },
  { id: 'n2', type: 'contract', title: 'Contract signed', message: 'Fernando Ochoa signed the purchase agreement', time: '1h ago', read: false },
  { id: 'n3', type: 'visit', title: 'Visit confirmed', message: 'Miguel Castro for Torre Ángel — Nov 16, 3pm', time: '2h ago', read: false },
  { id: 'n4', type: 'rent', title: 'Rent payment received', message: 'Studio Reforma 222 — $28,000 MXN', time: '4h ago', read: true },
  { id: 'n5', type: 'ai', title: 'AI report ready', message: 'Monthly performance analysis is ready', time: '6h ago', read: true },
]

export const MOCK_REVENUE_CHART = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  sales: [180, 220, 195, 280, 310, 265, 340, 290, 385, 410, 520, 480],
  rentals: [42, 48, 52, 58, 61, 65, 70, 68, 74, 80, 88, 92],
}

export const MOCK_LEASES = [
  { id: 'r1', property: 'Studio Reforma 222', tenant: 'Patricia Luna', rent: 28000, due: '2024-11-01', status: 'paid', months: 8, startDate: '2024-03-01', email: 'patricia.luna@corp.mx', phone: '+52 55 1111 9999' },
  { id: 'r2', property: 'Depto Santa Fe 8B', tenant: 'Fernando Torres', rent: 22000, due: '2024-11-05', status: 'overdue', months: 3, startDate: '2024-08-05', email: 'f.torres@gmail.com', phone: '+52 55 4444 3333' },
  { id: 'r3', property: 'Penthouse 42A', tenant: 'Carlos V.', rent: 85000, due: '2024-11-10', status: 'paid', months: 14, startDate: '2023-09-10', email: 'carlosv@corp.mx', phone: '+52 55 9999 8888' },
  { id: 'r4', property: 'Casa Coyoacán', tenant: 'Ana Martínez', rent: 35000, due: '2024-11-15', status: 'pending', months: 6, startDate: '2024-05-15', email: 'ana.m@gmail.com', phone: '+52 55 6666 7777' },
]

export const MOCK_CALENDAR_EVENTS = [
  { id: 'e1', title: 'Property Visit — Penthouse 42A', time: '10:00', client: 'Miguel Castro', type: 'visit', day: 16, color: '#FF5A1F' },
  { id: 'e2', title: 'Contract Signing — Reforma Studio', time: '14:00', client: 'Patricia Luna', type: 'contract', day: 16, color: '#10B981' },
  { id: 'e6', title: 'Notary appointment', time: '16:30', client: 'Patricia Luna', type: 'meeting', day: 16, color: '#6B7280' },
  { id: 'e3', title: 'Follow-up call — Roberto M.', time: '11:30', client: 'Roberto Mendoza', type: 'call', day: 17, color: '#7C6CFF' },
  { id: 'e4', title: 'Property Visit — Villa Lomas', time: '15:00', client: 'Ana García', type: 'visit', day: 19, color: '#FF5A1F' },
  { id: 'e5', title: 'Team meeting', time: '09:00', client: null, type: 'internal', day: 20, color: '#6B7280' },
  { id: 'e7', title: 'Mortgage review — Casa Coyoacán', time: '12:00', client: 'Fernando Ochoa', type: 'call', day: 22, color: '#7C6CFF' },
]

export const MOCK_TENANTS = [
  { id: 'ten1', name: 'Propiedades Elite', slug: 'propiedades-elite', plan: 'enterprise', status: 'active', agents: 24, properties: 312, aiCredits: 5000, storage: '48 GB', revenue: 2400, createdAt: '2024-01-15' },
  { id: 'ten2', name: 'Casas Premium', slug: 'casas-premium', plan: 'pro', status: 'active', agents: 8, properties: 96, aiCredits: 1000, storage: '12 GB', revenue: 800, createdAt: '2024-03-22' },
  { id: 'ten3', name: 'Inmuebles del Norte', slug: 'inmuebles-norte', plan: 'starter', status: 'active', agents: 3, properties: 28, aiCredits: 250, storage: '4 GB', revenue: 200, createdAt: '2024-06-10' },
  { id: 'ten4', name: 'Luxury Homes CDMX', slug: 'luxury-homes', plan: 'enterprise', status: 'suspended', agents: 15, properties: 187, aiCredits: 0, storage: '32 GB', revenue: 0, createdAt: '2023-11-08' },
  { id: 'ten5', name: 'ReMax Partners', slug: 'remax-partners', plan: 'pro', status: 'trial', agents: 5, properties: 42, aiCredits: 100, storage: '6 GB', revenue: 0, createdAt: '2024-11-01' },
]

export const ACTIVITY_FEED = [
  { id: 'a1', user: 'Alejandro Reyes', action: 'created property', target: 'Penthouse 42A — Polanco', time: '2m ago', type: 'property' },
  { id: 'a2', user: 'Sofia Martinez', action: 'moved lead', target: 'Isabella Vargas → Qualified', time: '8m ago', type: 'crm' },
  { id: 'a3', user: 'Carlos López', action: 'signed contract', target: 'Fernando Ochoa / Studio Reforma', time: '1h ago', type: 'contract' },
  { id: 'a4', user: 'AI Copilot', action: 'generated description', target: 'Villa Los Pinos', time: '2h ago', type: 'ai' },
  { id: 'a5', user: 'Ana Torres', action: 'uploaded documents', target: '3 files / Casa Coyoacán', time: '3h ago', type: 'document' },
]
