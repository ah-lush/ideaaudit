import type { AuthUser } from '@/types/auth'
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  isAuthenticated: boolean
  _hasHydrated: boolean

  setAuth: (user: AuthUser, accessToken: string) => void
  clearAuth: () => void
  updateUser: (data: Partial<AuthUser>) => void
  setHasHydrated: (state: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        _hasHydrated: false,

        setAuth: (user, accessToken) =>
          set({
            user,
            accessToken,
            isAuthenticated: true,
          }),

        clearAuth: () =>
          set({
            user: null,
            accessToken: null,
            isAuthenticated: false,
          }),

        updateUser: (data) =>
          set((state) => ({
            user: state.user ? { ...state.user, ...data } : null,
          })),

        setHasHydrated: (state) =>
          set({
            _hasHydrated: state,
          }),
      }),
      {
        name: 'auth-storage',
        partialize: (state) => ({
          user: state.user,
          accessToken: state.accessToken,
          isAuthenticated: state.isAuthenticated,
        }),
        onRehydrateStorage: () => (state) => {
          state?.setHasHydrated(true)
        },
      },
    ),
  ),
)

export function useAuthHydrated() {
  return useAuthStore((state) => state._hasHydrated)
}
