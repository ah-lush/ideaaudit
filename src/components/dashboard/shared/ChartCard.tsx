import { cn } from '@/lib/utils'
import { motion, type Variants } from 'framer-motion'

const chartVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
}

interface ChartCardProps {
  title: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
  className?: string
  delay?: number
}

export function ChartCard({ title, icon: Icon, children, className, delay = 0 }: ChartCardProps) {
  return (
    <motion.div
      variants={chartVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px' }}
      transition={{ delay }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md',
        className,
      )}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      {children}
    </motion.div>
  )
}
