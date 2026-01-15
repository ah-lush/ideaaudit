import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { ReportEmptyState } from './ReportEmptyState'

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

interface ReportSectionProps {
  title: string
  icon?: LucideIcon
  children: ReactNode
  isEmpty?: boolean
  emptyTitle?: string
  emptyDescription?: string
  emptyIcon?: LucideIcon
  className?: string
  cardClassName?: string
  noPadding?: boolean
}

export function ReportSection({
  title,
  icon: Icon,
  children,
  isEmpty = false,
  emptyTitle,
  emptyDescription,
  emptyIcon,
  className,
  cardClassName,
  noPadding = false,
}: ReportSectionProps) {
  if (isEmpty) {
    return (
      <ReportEmptyState
        title={emptyTitle || `${title} Unavailable`}
        description={emptyDescription}
        icon={emptyIcon}
        className={className}
      />
    )
  }

  return (
    <motion.div variants={itemVariants} className={className}>
      <Card className={cardClassName}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {Icon && <Icon className="h-5 w-5" />}
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className={noPadding ? 'p-0' : undefined}>{children}</CardContent>
      </Card>
    </motion.div>
  )
}
