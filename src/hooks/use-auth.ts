import { useMutation } from '@tanstack/react-query'
import { useTRPC } from '@/integrations/trpc/react'
import { useAuthStore } from '@/stores/auth.store'

/**
 * Authentication Hook
 * Provides auth state from Zustand store and helper functions
 * Uses tRPC with TanStack Query mutations
 */
export function useAuth() {
  const { user, isAuthenticated, isLoading, setUser, setLoading, clearAuth, updateUser } = useAuthStore()
  const trpc = useTRPC()

  const login = useMutation(
    trpc.auth.login.mutationOptions({
      onMutate: () => setLoading(true),
      onSuccess: (data) => {
        setUser(data.user)
      },
      onError: (error) => {
        console.error('Login error:', error)
      },
      onSettled: () => setLoading(false),
    })
  )

  const signup = useMutation(
    trpc.auth.signup.mutationOptions({
      onMutate: () => setLoading(true),
      onError: (error) => {
        console.error('Signup error:', error)
      },
      onSettled: () => setLoading(false),
    })
  )

  const logout = useMutation(
    trpc.auth.logout.mutationOptions({
      onMutate: () => setLoading(true),
      onSuccess: () => {
        clearAuth()
      },
      onError: (error) => {
        console.error('Logout error:', error)
        clearAuth()
      },
      onSettled: () => setLoading(false),
    })
  )

  const verifyEmail = useMutation(
    trpc.auth.verifyEmail.mutationOptions({
      onMutate: () => setLoading(true),
      onError: (error) => {
        console.error('Verification error:', error)
      },
      onSettled: () => setLoading(false),
    })
  )

  const resendOTP = useMutation(
    trpc.auth.resendOTP.mutationOptions({
      onMutate: () => setLoading(true),
      onError: (error) => {
        console.error('Resend OTP error:', error)
      },
      onSettled: () => setLoading(false),
    })
  )

  const forgotPassword = useMutation(
    trpc.auth.forgotPassword.mutationOptions({
      onMutate: () => setLoading(true),
      onError: (error) => {
        console.error('Forgot password error:', error)
      },
      onSettled: () => setLoading(false),
    })
  )

  const resetPassword = useMutation(
    trpc.auth.resetPassword.mutationOptions({
      onMutate: () => setLoading(true),
      onError: (error) => {
        console.error('Reset password error:', error)
      },
      onSettled: () => setLoading(false),
    })
  )

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
    verifyEmail,
    resendOTP,
    forgotPassword,
    resetPassword,
    setUser,
    clearAuth,
    updateUser,
  }
}
