import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'

interface ResendOTPProps {
  onResend: () => Promise<{ success: boolean; message: string }>
  countdownSeconds?: number
  disabled?: boolean
  className?: string
}

export function ResendOTP({
  onResend,
  countdownSeconds = 30,
  disabled = false,
  className = '',
}: ResendOTPProps) {
  const [countdown, setCountdown] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleResend = async () => {
    if (countdown > 0 || isLoading || disabled) return

    setIsLoading(true)
    setMessage(null)

    try {
      const result = await onResend()
      if (result.success) {
        setMessage({ type: 'success', text: result.message })
        setCountdown(countdownSeconds)
      } else {
        setMessage({ type: 'error', text: result.message })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to resend code. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <Button
        type="button"
        variant="link"
        onClick={handleResend}
        disabled={countdown > 0 || isLoading || disabled}
        className="text-sm"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : countdown > 0 ? (
          `Resend in ${countdown}s`
        ) : (
          'Resend Code'
        )}
      </Button>

      {message && (
        <p
          className={`text-sm ${
            message.type === 'success' ? 'text-green-600' : 'text-destructive'
          }`}
        >
          {message.text}
        </p>
      )}
    </div>
  )
}
