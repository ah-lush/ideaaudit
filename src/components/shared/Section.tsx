import { type ReactNode, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  fullWidth?: boolean
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ children, className, id, fullWidth = false }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        className={cn(
          'py-20 md:py-32',
          !fullWidth && 'container mx-auto px-4',
          className
        )}
      >
        {children}
      </section>
    )
  }
)

Section.displayName = 'Section'
