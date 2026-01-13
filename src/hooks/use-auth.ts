import { useTRPC } from '@/integrations/trpc/react'
import { useAuthStore, useAuthHydrated } from '@/stores/auth.store'
import { useMutation } from '@tanstack/react-query'

export function useAuth() {
  const { user, isAuthenticated, setAuth, clearAuth, updateUser } = useAuthStore()
  const hasHydrated = useAuthHydrated()
  const trpc = useTRPC()

  const login = useMutation(
    trpc.auth.login.mutationOptions({
      onSuccess: (data) => {
        setAuth(data.user, data.accessToken)
      },
    }),
  )

  const signup = useMutation(trpc.auth.signup.mutationOptions({}))

  const logout = useMutation(
    trpc.auth.logout.mutationOptions({
      onSuccess: () => {
        clearAuth()
      },
      onError: () => {
        clearAuth()
      },
    }),
  )

  const verifyEmail = useMutation(
    trpc.auth.verifyEmail.mutationOptions({
      onSuccess: (data) => {
        setAuth(data.user, data.accessToken)
      },
    }),
  )

  const resendOTP = useMutation(trpc.auth.resendOTP.mutationOptions({}))

  const forgotPassword = useMutation(trpc.auth.forgotPassword.mutationOptions({}))

  const resetPassword = useMutation(trpc.auth.resetPassword.mutationOptions({}))

  return {
    user,
    isAuthenticated,
    hasHydrated,
    login,
    signup,
    logout,
    verifyEmail,
    resendOTP,
    forgotPassword,
    resetPassword,
    clearAuth,
    updateUser,
  }
}
