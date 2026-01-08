import { useState } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { OTPInput } from '@/components/auth/OTPInput'
import { ResendOTP } from '@/components/auth/ResendOTP'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/hooks/use-auth'
import { Loader2, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'

export const Route = createFileRoute('/(auth)/verify-email')({
  component: VerifyEmailPage,
  validateSearch: (search: Record<string, unknown>) => ({
    email: (search.email as string) || '',
  }),
})

function VerifyEmailPage() {
  const navigate = useNavigate()
  const search = useSearch({ from: '/(auth)/verify-email' })
  const { verifyEmail, resendOTP } = useAuth()

  const [otp, setOtp] = useState('')
  const [email, setEmail] = useState(search.email)
  const [isVerified, setIsVerified] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (otp.length !== 6) {
      setError('Please enter the complete 6-digit code')
      return
    }

    if (!email) {
      setError('Email is required')
      return
    }

    verifyEmail.mutate(
      { email, otp },
      {
        onSuccess: (result) => {
          setIsVerified(true)
          toast.success(result.message)

          setTimeout(() => {
            navigate({ to: '/login', search: { email } })
          }, 2000)
        },
        onError: (err) => {
          setError(err.message || 'Verification failed')
          toast.error(err.message || 'Verification failed')
        },
      }
    )
  }

  const handleResend = async () => {
    if (!email) {
      toast.error('Please enter your email address')
      return { success: false, message: 'Email is required' }
    }

    resendOTP.mutate(
      { email },
      {
        onSuccess: (result) => {
          toast.success(result.message)
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to resend OTP')
        },
      }
    )
    return { success: true, message: 'Sending...' }
  }

  if (isVerified) {
    return (
      <AuthLayout
        title="Email Verified!"
        subtitle="Redirecting you to login..."
        bgImage="/images/verify.jpg"
      >
        <div className="flex flex-col items-center justify-center py-12">
          <CheckCircle2 className="h-20 w-20 text-primary mb-4" />
          <p className="text-center text-muted-foreground">
            Your email has been verified successfully. You can now login to your account.
          </p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Verify your email"
      subtitle="Enter the 6-digit code sent to your email"
      bgImage="/images/verify.jpg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Input */}
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={verifyEmail.isPending}
            required
          />
        </div>

        {/* OTP Input */}
        <div className="space-y-4">
          <Label>Verification Code</Label>
          <OTPInput
            length={6}
            value={otp}
            onChange={setOtp}
            disabled={verifyEmail.isPending}
            error={!!error}
          />

          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Resend OTP */}
        <ResendOTP onResend={handleResend} disabled={!email || resendOTP.isPending} />

        {/* Submit Button */}
        <Button type="submit" className="w-full" disabled={verifyEmail.isPending || !otp || !email}>
          {verifyEmail.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Verifying...
            </>
          ) : (
            'Verify Email'
          )}
        </Button>

        {/* Back to Signup */}
        <div className="flex items-center justify-center gap-2 text-sm">
          <Button
            type="button"
            variant="link"
            className="p-0 h-auto text-muted-foreground"
            onClick={() => navigate({ to: '/signup' })}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to signup
          </Button>
        </div>
      </form>
    </AuthLayout>
  )
}
