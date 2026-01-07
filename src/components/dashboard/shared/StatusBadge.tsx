import { CheckCircle2, Clock, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { InsightStatus } from '@/types/insight'

interface StatusBadgeProps {
  status: InsightStatus
  progress?: number
}

const statusConfig = {
  pending: {
    label: 'Pending',
    className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    icon: Clock,
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    icon: Loader2,
  },
  completed: {
    label: 'Completed',
    className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    icon: CheckCircle2,
  },
}

export function StatusBadge({ status, progress }: StatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
          config.className
        )}
      >
        <Icon className="h-3.5 w-3.5" />
        {config.label}
      </span>
      {status === 'in-progress' && typeof progress === 'number' && (
        <span className="text-xs font-medium text-muted-foreground">({progress}%)</span>
      )}
    </div>
  )
}
