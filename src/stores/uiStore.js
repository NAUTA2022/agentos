import { create } from 'zustand'

export const useUIStore = create((set) => ({
  sidebarExpanded: true,
  commandPaletteOpen: false,
  notificationCenterOpen: false,
  currentRole: 'owner',   // 'agent' | 'owner' | 'superadmin' | 'tenant'
  aiCopilotOpen: false,
  aiCopilotContext: null,   // pre-fills AI input on open
  aiCopilotFocusMode: false, // large centered mode from AI Tools
  aiCopilotWasOpen: false,   // controls floating bubble visibility
  activeTheme: 'light',

  setCurrentRole: (role) => set({ currentRole: role }),

  toggleSidebar: () => set((s) => ({ sidebarExpanded: !s.sidebarExpanded })),
  setSidebarExpanded: (v) => set({ sidebarExpanded: v }),

  openCommandPalette: () => set({ commandPaletteOpen: true }),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),

  openNotifications: () => set({ notificationCenterOpen: true }),
  closeNotifications: () => set({ notificationCenterOpen: false }),
  toggleNotifications: () => set((s) => ({ notificationCenterOpen: !s.notificationCenterOpen })),

  openAICopilot: () => set({ aiCopilotOpen: true, aiCopilotContext: null, aiCopilotFocusMode: false }),
  closeAICopilot: () => set((s) => ({ aiCopilotOpen: false, aiCopilotContext: null, aiCopilotFocusMode: false, aiCopilotWasOpen: s.aiCopilotFocusMode })),
  toggleAICopilot: () => set((s) => ({ aiCopilotOpen: !s.aiCopilotOpen, aiCopilotFocusMode: false })),
  openAICopilotWith: (context) => set({ aiCopilotOpen: true, aiCopilotContext: context, aiCopilotFocusMode: false }),
  // Focus mode: large centered panel, leaves floating bubble on close
  openAICopilotFocus: (context) => set({ aiCopilotOpen: true, aiCopilotContext: context, aiCopilotFocusMode: true, aiCopilotWasOpen: false }),
  dismissFloatingBubble: () => set({ aiCopilotWasOpen: false }),
  clearAIContext: () => set({ aiCopilotContext: null }),

  setTheme: (theme) => set({ activeTheme: theme }),
}))
