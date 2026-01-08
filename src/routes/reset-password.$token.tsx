import { useState, useEffect } from 'react'
import { useNavigate, useParams } from '@tanstack/react-router'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/hooks/use-auth'
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'

export const Route = createFileRoute('/reset-password/$token')({
  component: ResetPasswordPage,
})

function ResetPasswordPage() {
  const navigate = useNavigate()
  const { token } = useParams({ from: '/reset-password/$token' })
  const { resetPassword } = useAuth()

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')
  const [isValidToken, setIsValidToken] = useState(true)

  useEffect(() => {
    if (!token) {
      setIsValidToken(false)
      setError('Invalid reset link')
    }
  }, [token])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!password || !confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords don't match")
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    resetPassword.mutate(
      { token: token || '', password },
      {
        onSuccess: (result) => {
          setIsSuccess(true)
          toast.success(result.message)

          setTimeout(() => {
            navigate({ to: '/login' })
          }, 3000)
        },
        onError: (err) => {
          setError(err.message || 'Failed to reset password')
          toast.error(err.message || 'Failed to reset password')
        },
      }
    )
  }

  if (!isValidToken) {
    return (
      <AuthLayout
        title="Invalid Reset Link"
        subtitle="This password reset link is invalid or has expired"
        bgImage="/images/forgot-password.jpg"
      >
        <div className="space-y-6">
          <div className="flex flex-col items-center justify-center py-8">
            <AlertCircle className="h-16 w-16 text-destructive mb-4" />
            <p className="text-center text-muted-foreground">
              The password reset link you clicked is invalid or has expired. Please request a new
              one.
            </p>
          </div>

          <div className="space-y-4">
            <Button
              type="button"
              className="w-full"
              onClick={() => navigate({ to: '/forgot-password' })}
            >
              Request New Reset Link
            </Button>

            <Button
              type="button"
              variant="link"
              className="w-full"
              onClick={() => navigate({ to: '/login' })}
            >
              Back to Login
            </Button>
          </div>
        </div>
      </AuthLayout>
    )
  }

  if (isSuccess) {
    return (
      <AuthLayout
        title="Password Reset Successful!"
        subtitle="Redirecting you to login..."
        bgImage="/images/forgot-password.jpg"
      >
        <div className="flex flex-col items-center justify-center py-12">
          <CheckCircle2 className="h-20 w-20 text-primary mb-4" />
          <p className="text-center text-muted-foreground">
            Your password has been reset successfully. You can now login with your new password.
          </p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your new password below"
      bgImage="/images/forgot-password.jpg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password">New Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={resetPassword.isPending}
              required
              minLength={8}
              className={error ? 'border-destructive' : ''}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={resetPassword.isPending}
              required
              minLength={8}
              className={error ? 'border-destructive' : ''}
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}

          <p className="text-xs text-muted-foreground">
            Password must be at least 8 characters with uppercase, lowercase, and numbers.
          </p>
        </div>

        <Button type="submit" className="w-full" disabled={resetPassword.isPending || !password || !confirmPassword}>
          {resetPassword.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Resetting...
            </>
          ) : (
            'Reset Password'
          )}
        </Button>

        <div className="flex items-center justify-center">
          <Button
            type="button"
            variant="link"
            className="text-muted-foreground"
            onClick={() => navigate({ to: '/login' })}
          >
            Back to login
          </Button>
        </div>
      </form>
    </AuthLayout>
  )
}
