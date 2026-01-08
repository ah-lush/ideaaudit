import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/hooks/use-auth'
import { Loader2, ArrowLeft, Mail } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'

export const Route = createFileRoute('/(auth)/forgot-password')({
  component: ForgotPasswordPage,
})

function ForgotPasswordPage() {
  const navigate = useNavigate()
  const { forgotPassword } = useAuth()

  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email) {
      setError('Please enter your email address')
      return
    }

    forgotPassword.mutate(
      { email },
      {
        onSuccess: (result) => {
          setIsSubmitted(true)
          toast.success(result.message)
        },
        onError: (err) => {
          setError(err.message || 'Failed to send reset email')
          toast.error(err.message || 'Failed to send reset email')
        },
      }
    )
  }

  if (isSubmitted) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle="We've sent you a password reset link"
        bgImage="/images/forgot-password.jpg"
      >
        <div className="space-y-6">
          <div className="flex flex-col items-center justify-center py-8">
            <div className="mb-4 rounded-full bg-primary/10 p-4">
              <Mail className="h-12 w-12 text-primary" />
            </div>
            <p className="text-center text-muted-foreground">
              We've sent a password reset link to <strong>{email}</strong>. Please check your
              inbox and follow the instructions.
            </p>
          </div>

          <div className="space-y-4">
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => {
                setIsSubmitted(false)
                setEmail('')
              }}
            >
              Didn't receive the email? Try again
            </Button>

            <Button
              type="button"
              variant="link"
              className="w-full"
              onClick={() => navigate({ to: '/login' })}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to login
            </Button>
          </div>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a reset link"
      bgImage="/images/forgot-password.jpg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={forgotPassword.isPending}
            required
            className={error ? 'border-destructive' : ''}
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>

        <Button type="submit" className="w-full" disabled={forgotPassword.isPending || !email}>
          {forgotPassword.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            'Send Reset Link'
          )}
        </Button>

        <div className="flex items-center justify-center">
          <Button
            type="button"
            variant="link"
            className="text-muted-foreground"
            onClick={() => navigate({ to: '/login' })}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to login
          </Button>
        </div>
      </form>
    </AuthLayout>
  )
}
