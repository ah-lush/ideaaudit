import { forwardRef, useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'

interface OTPInputProps {
  length?: number
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  error?: boolean
  className?: string
}

export const OTPInput = forwardRef<HTMLDivElement, OTPInputProps>(
  ({ length = 6, value, onChange, disabled = false, error = false, className = '', ...props }, ref) => {
    const inputRefs = useRef<(HTMLInputElement | null)[]>([])
    const [innerValue, setInnerValue] = useState(value.split(''))

    useEffect(() => {
      setInnerValue(value.split(''))
    }, [value])

    const handleChange = (index: number, char: string) => {
      if (char.length > 1) {
        // Handle paste
        const pastedData = char.slice(0, length - index)
        const newValue = [...innerValue]
        for (let i = 0; i < pastedData.length && index + i < length; i++) {
          newValue[index + i] = pastedData[i] || ''
        }
        setInnerValue(newValue)
        onChange(newValue.join(''))

        // Focus the next empty input or the last one
        const nextEmptyIndex = newValue.findIndex((val, i) => i >= index && !val)
        const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : length - 1
        inputRefs.current[focusIndex]?.focus()
        return
      }

      if (char === '') {
        // Handle backspace
        const newValue = [...innerValue]
        newValue[index] = ''
        setInnerValue(newValue)
        onChange(newValue.join(''))

        // Focus previous input
        if (index > 0) {
          inputRefs.current[index - 1]?.focus()
        }
        return
      }

      // Handle single character input
      if (!/^\d+$/.test(char)) return // Only allow digits

      const newValue = [...innerValue]
      newValue[index] = char
      setInnerValue(newValue)
      onChange(newValue.join(''))

      // Focus next input
      if (index < length - 1) {
        inputRefs.current[index + 1]?.focus()
      }
    }

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace' && !innerValue[index] && index > 0) {
        // Focus previous input on backspace if current is empty
        inputRefs.current[index - 1]?.focus()
      }
    }

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      e.target.select()
    }

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>, index: number) => {
      e.preventDefault()
      const pastedData = e.clipboardData.getData('text').slice(0, length - index)

      // Filter to only keep digits
      const digitsOnly = pastedData.replace(/\D/g, '')

      const newValue = [...innerValue]
      for (let i = 0; i < digitsOnly.length && index + i < length; i++) {
        newValue[index + i] = digitsOnly[i] || ''
      }
      setInnerValue(newValue)
      onChange(newValue.join(''))

      // Focus the next empty input or the last filled one
      const nextEmptyIndex = newValue.findIndex((val, i) => i >= index && !val)
      const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : length - 1
      inputRefs.current[focusIndex]?.focus()
    }

    return (
      <div ref={ref} className={`flex gap-2 justify-center ${className}`} {...props}>
        {Array.from({ length }).map((_, index) => (
          <Input
            key={index}
            ref={(el) => {
              if (el) inputRefs.current[index] = el
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={innerValue[index] || ''}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onFocus={handleFocus}
            onPaste={(e) => handlePaste(e, index)}
            disabled={disabled}
            className={`w-12 h-14 text-center text-2xl font-semibold ${
              error
                ? 'border-destructive focus:border-destructive focus:ring-destructive'
                : 'focus:border-primary focus:ring-primary'
            }`}
            aria-label={`OTP digit ${index + 1}`}
          />
        ))}
      </div>
    )
  }
)

OTPInput.displayName = 'OTPInput'
