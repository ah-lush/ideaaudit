import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { AuthUser } from '@/types/auth'

interface AuthState {
  // State
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean

  // Actions
  setUser: (user: AuthUser | null) => void
  setLoading: (loading: boolean) => void
  clearAuth: () => void
  updateUser: (data: Partial<AuthUser>) => void
}

/**
 * Authentication Store
 * Manages user authentication state using Zustand
 */
export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        user: null,
        isAuthenticated: false,
        isLoading: false,

        // Actions
        setUser: (user) =>
          set({
            user,
            isAuthenticated: !!user,
            isLoading: false,
          }),

        setLoading: (loading) => set({ isLoading: loading }),

        clearAuth: () =>
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          }),

        updateUser: (data) =>
          set((state) => ({
            user: state.user ? { ...state.user, ...data } : null,
          })),
      }),
      {
        name: 'auth-storage',
        // Only persist user and isAuthenticated, not loading state
        partialize: (state) => ({
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    )
  )
)
