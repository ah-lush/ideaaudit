import { cn } from '@/lib/utils'

interface DataUnavailableProps {
  label?: string
  className?: string
  inline?: boolean
}

export function DataUnavailable({ label = 'Data unavailable', className, inline = false }: DataUnavailableProps) {
  if (inline) {
    return <span className={cn('text-muted-foreground italic', className)}>{label}</span>
  }

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3',
        className
      )}
    >
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  )
}
