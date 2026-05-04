import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'

import ClientLayout from '@/layouts/ClientLayout'
import AdminLayout from '@/layouts/AdminLayout'
import PublicLayout from '@/layouts/PublicLayout'

import LandingPage from '@/pages/public/LandingPage'
import LoginPage from '@/pages/auth/LoginPage'

import DashboardPage from '@/pages/client/DashboardPage'
import CRMPage from '@/pages/client/CRMPage'
import PropertiesPage from '@/pages/client/PropertiesPage'
import ContractsPage from '@/pages/client/ContractsPage'
import RentPage from '@/pages/client/RentPage'
import AnalyticsPage from '@/pages/client/AnalyticsPage'
import CalendarPage from '@/pages/client/CalendarPage'
import TasksPage from '@/pages/client/TasksPage'
import DocumentsPage from '@/pages/client/DocumentsPage'
import ConversationsPage from '@/pages/client/ConversationsPage'
import AIToolsPage from '@/pages/client/AIToolsPage'
import SettingsPage from '@/pages/client/SettingsPage'
import HelpPage from '@/pages/client/HelpPage'

import AdminDashboardPage from '@/pages/admin/AdminDashboardPage'
import TenantsPage from '@/pages/admin/TenantsPage'
import APICredentialsPage from '@/pages/admin/APICredentialsPage'
import RolesPage from '@/pages/admin/RolesPage'
import AuditPage from '@/pages/admin/AuditPage'
import PlatformPage from '@/pages/admin/PlatformPage'

import BrandLayout from '@/layouts/BrandLayout'
import BrandSettingsPage from '@/pages/brand/BrandSettingsPage'
import LandingBuilderPage from '@/pages/brand/LandingBuilderPage'

import TenantLayout from '@/layouts/TenantLayout'
import TenantPortalPage from '@/pages/tenant/TenantPortalPage'

import CommandPalette from '@/components/overlays/CommandPalette'
import NotificationCenter from '@/components/overlays/NotificationCenter'
import AICopilot from '@/components/ai/AICopilot'
import RoleSwitcher from '@/components/dev/RoleSwitcher'
import { useUIStore } from '@/stores/uiStore'

export default function App() {
  const { commandPaletteOpen } = useUIStore()

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<LandingPage />} />
          </Route>

          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />

          {/* Client App */}
          <Route path="/app" element={<ClientLayout />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="crm" element={<CRMPage />} />
            <Route path="properties" element={<PropertiesPage />} />
            <Route path="contracts" element={<ContractsPage />} />
            <Route path="rent" element={<RentPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="documents" element={<DocumentsPage />} />
            <Route path="conversations" element={<ConversationsPage />} />
            <Route path="ai" element={<AIToolsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="help" element={<HelpPage />} />
          </Route>

          {/* Super Admin */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="tenants" element={<TenantsPage />} />
            <Route path="platform" element={<PlatformPage />} />
            <Route path="api-credentials" element={<APICredentialsPage />} />
            <Route path="roles" element={<RolesPage />} />
            <Route path="audit" element={<AuditPage />} />
          </Route>

          {/* Tenant Portal */}
          <Route path="/tenant" element={<TenantLayout />}>
            <Route index element={<Navigate to="/tenant/portal" replace />} />
            <Route path="portal" element={<TenantPortalPage />} />
          </Route>

          {/* Brand Builder */}
          <Route path="/brand" element={<BrandLayout />}>
            <Route index element={<Navigate to="/brand/settings" replace />} />
            <Route path="settings" element={<BrandSettingsPage />} />
            <Route path="landing" element={<LandingBuilderPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>

      <CommandPalette />
      <NotificationCenter />
      <AICopilot />
      <RoleSwitcher />

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#fff',
            color: '#0F0F0E',
            borderRadius: '16px',
            border: '1px solid rgba(20,20,20,0.06)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
            padding: '14px 18px',
          },
        }}
      />
    </>
  )
}
