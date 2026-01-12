import { useTRPC } from '@/integrations/trpc/react'
import { useAuthStore } from '@/stores/auth.store'
import { useMutation } from '@tanstack/react-query'

export function useAuth() {
  const { user, isAuthenticated, setUser, clearAuth, updateUser } = useAuthStore()
  const trpc = useTRPC()

  const login = useMutation(
    trpc.auth.login.mutationOptions({
      onSuccess: (data) => {
        setUser(data.user)
      },
      onError: (error) => {
        console.error('Login error:', error)
      },
    }),
  )

  const signup = useMutation(
    trpc.auth.signup.mutationOptions({
      onError: (error) => {
        console.error('Signup error:', error)
      },
    }),
  )

  const logout = useMutation(
    trpc.auth.logout.mutationOptions({
      onSuccess: () => {
        clearAuth()
      },
      onError: (error) => {
        console.error('Logout error:', error)
        clearAuth()
      },
    }),
  )

  const verifyEmail = useMutation(
    trpc.auth.verifyEmail.mutationOptions({
      onSuccess: (data) => {
        setUser(data.user)
      },
      onError: (error) => {
        console.error('Verification error:', error)
      },
    }),
  )

  const resendOTP = useMutation(
    trpc.auth.resendOTP.mutationOptions({
      onError: (error) => {
        console.error('Resend OTP error:', error)
      },
    }),
  )

  const forgotPassword = useMutation(
    trpc.auth.forgotPassword.mutationOptions({
      onError: (error) => {
        console.error('Forgot password error:', error)
      },
    }),
  )

  const resetPassword = useMutation(
    trpc.auth.resetPassword.mutationOptions({
      onError: (error) => {
        console.error('Reset password error:', error)
      },
    }),
  )

  return {
    user,
    isAuthenticated,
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
