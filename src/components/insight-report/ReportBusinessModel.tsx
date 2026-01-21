import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hasData, formatPercentage } from '@/lib/report-utils'
import type { InsightReport, RevenueStream, CostItem } from '@/types/insight'
import { motion } from 'framer-motion'
import {
  Boxes,
  CircleDollarSign,
  Handshake,
  Heart,
  Layers,
  Lightbulb,
  Truck,
  Users,
  Wallet,
} from 'lucide-react'
import { ReportEmptyState } from './shared/ReportEmptyState'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

interface ReportBusinessModelProps {
  report: InsightReport
}

function CanvasBlock({
  title,
  items,
  icon: Icon,
  className,
}: {
  title: string
  items: string[]
  icon: typeof Lightbulb
  className?: string
}) {
  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <Icon className="h-4 w-4" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {hasData(items) ? (
          <ul className="space-y-1.5">
            {items.map((item, i) => (
              <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground italic">Not specified</p>
        )}
      </CardContent>
    </Card>
  )
}

function RevenueStreamCard({ stream }: { stream: RevenueStream }) {
  const typeColors: Record<string, string> = {
    subscription: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    'one-time': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    transaction: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    licensing: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    advertising: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    freemium: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
  }

  return (
    <div className="p-4 rounded-lg border border-border bg-secondary/20">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="font-medium text-sm">{stream.name}</p>
          {stream.estimatedRevenue && (
            <p className="text-xs text-muted-foreground">{stream.estimatedRevenue}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {stream.percentage !== undefined && (
            <span className="text-xs font-medium">{formatPercentage(stream.percentage)}</span>
          )}
          <Badge className={typeColors[stream.type] || 'bg-secondary'}>{stream.type}</Badge>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{stream.description}</p>
    </div>
  )
}

function CostItemCard({ cost }: { cost: CostItem }) {
  return (
    <div className="p-3 rounded-lg border border-border bg-secondary/20">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-medium text-sm">{cost.name}</p>
          <p className="text-xs text-muted-foreground">{cost.description}</p>
        </div>
        <div className="text-right shrink-0">
          <Badge variant="outline" className={cost.category === 'fixed' ? 'border-blue-500' : 'border-orange-500'}>
            {cost.category}
          </Badge>
          {cost.estimatedCost && <p className="text-xs text-muted-foreground mt-1">{cost.estimatedCost}</p>}
        </div>
      </div>
    </div>
  )
}

export function ReportBusinessModel({ report }: ReportBusinessModelProps) {
  const { businessModel } = report

  if (!businessModel) {
    return (
      <ReportEmptyState
        title="Business Model Canvas Coming Soon"
        description="The business model canvas will provide a comprehensive view of your value proposition, revenue streams, and key activities once the full analysis is complete."
        icon={Boxes}
      />
    )
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Value Proposition - Full Width */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/30 bg-primary/5">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              Value Proposition
            </CardTitle>
          </CardHeader>
          <CardContent>
            {hasData(businessModel.valueProposition) ? (
              <ul className="space-y-2">
                {businessModel.valueProposition.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground italic">Value proposition not yet defined</p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Business Model Canvas Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div variants={itemVariants}>
          <CanvasBlock
            title="Key Partners"
            items={businessModel.keyPartners || []}
            icon={Handshake}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <CanvasBlock
            title="Key Activities"
            items={businessModel.keyActivities || []}
            icon={Layers}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <CanvasBlock
            title="Key Resources"
            items={businessModel.keyResources || []}
            icon={Boxes}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <CanvasBlock
            title="Customer Segments"
            items={businessModel.customerSegments || []}
            icon={Users}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <CanvasBlock
            title="Customer Relationships"
            items={businessModel.customerRelationships || []}
            icon={Heart}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <CanvasBlock
            title="Channels"
            items={businessModel.channels || []}
            icon={Truck}
          />
        </motion.div>
      </div>

      {/* Revenue Streams */}
      {hasData(businessModel.revenueStreams) && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CircleDollarSign className="h-5 w-5" />
                Revenue Streams
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {businessModel.revenueStreams.map((stream, i) => (
                  <RevenueStreamCard key={i} stream={stream} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Cost Structure */}
      {hasData(businessModel.costStructure) && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Cost Structure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                {businessModel.costStructure.map((cost, i) => (
                  <CostItemCard key={i} cost={cost} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}
