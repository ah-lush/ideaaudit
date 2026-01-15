import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { FileQuestion, type LucideIcon } from 'lucide-react'

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

interface ReportEmptyStateProps {
  title: string
  description?: string
  icon?: LucideIcon
  className?: string
}

export function ReportEmptyState({
  title,
  description = 'This section will be available once the analysis is complete.',
  icon: Icon = FileQuestion,
  className,
}: ReportEmptyStateProps) {
  return (
    <motion.div variants={itemVariants} initial="hidden" animate="visible" className={className}>
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Icon className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground max-w-md">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
