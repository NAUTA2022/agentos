import { create } from 'zustand'
import { MOCK_USER } from '@/lib/mockData'

export const useAuthStore = create((set) => ({
  user: MOCK_USER,
  isAuthenticated: true,

  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  updateUser: (data) => set((s) => ({ user: { ...s.user, ...data } })),
}))
