import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hasData } from '@/lib/report-utils'
import type { InsightReport, SWOTItem } from '@/types/insight'
import { motion } from 'framer-motion'
import { ArrowDown, Shield, Target, TrendingUp, Zap } from 'lucide-react'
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

interface ReportSWOTProps {
  report: InsightReport
}

function SWOTQuadrant({
  title,
  items,
  icon: Icon,
  colorClass,
  bgClass,
}: {
  title: string
  items: SWOTItem[]
  icon: typeof TrendingUp
  colorClass: string
  bgClass: string
}) {
  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'low':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
      default:
        return 'bg-secondary text-secondary-foreground'
    }
  }

  return (
    <Card className={`${bgClass} border-2`}>
      <CardHeader className="pb-3">
        <CardTitle className={`flex items-center gap-2 ${colorClass}`}>
          <Icon className="h-5 w-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {hasData(items) ? (
          <ul className="space-y-3">
            {items.map((item, index) => (
              <li key={item.id || index} className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-medium text-sm">{item.title}</span>
                  <Badge className={getImpactBadge(item.impact)} variant="secondary">
                    {item.impact}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{item.description}</p>
                {item.actionable && (
                  <p className="text-xs text-primary mt-1">
                    <span className="font-medium">Action:</span> {item.actionable}
                  </p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground italic">No {title.toLowerCase()} identified yet</p>
        )}
      </CardContent>
    </Card>
  )
}

export function ReportSWOT({ report }: ReportSWOTProps) {
  const { swotAnalysis } = report

  if (!swotAnalysis) {
    return (
      <ReportEmptyState
        title="SWOT Analysis Coming Soon"
        description="The SWOT analysis section will provide a comprehensive view of strengths, weaknesses, opportunities, and threats once the full analysis is complete."
        icon={Target}
      />
    )
  }

  const hasAnyData =
    hasData(swotAnalysis.strengths) ||
    hasData(swotAnalysis.weaknesses) ||
    hasData(swotAnalysis.opportunities) ||
    hasData(swotAnalysis.threats)

  if (!hasAnyData) {
    return (
      <ReportEmptyState
        title="SWOT Analysis Pending"
        description="The SWOT analysis is being generated. Please check back shortly."
        icon={Target}
      />
    )
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* SWOT Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div variants={itemVariants}>
          <SWOTQuadrant
            title="Strengths"
            items={swotAnalysis.strengths || []}
            icon={TrendingUp}
            colorClass="text-green-600 dark:text-green-400"
            bgClass="border-green-200 dark:border-green-900/50"
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <SWOTQuadrant
            title="Weaknesses"
            items={swotAnalysis.weaknesses || []}
            icon={ArrowDown}
            colorClass="text-red-600 dark:text-red-400"
            bgClass="border-red-200 dark:border-red-900/50"
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <SWOTQuadrant
            title="Opportunities"
            items={swotAnalysis.opportunities || []}
            icon={Zap}
            colorClass="text-blue-600 dark:text-blue-400"
            bgClass="border-blue-200 dark:border-blue-900/50"
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <SWOTQuadrant
            title="Threats"
            items={swotAnalysis.threats || []}
            icon={Shield}
            colorClass="text-orange-600 dark:text-orange-400"
            bgClass="border-orange-200 dark:border-orange-900/50"
          />
        </motion.div>
      </div>

      {/* Summary Stats */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>SWOT Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
              <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {swotAnalysis.strengths?.length || 0}
                </p>
                <p className="text-xs text-muted-foreground">Strengths</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-red-50 dark:bg-red-900/20">
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {swotAnalysis.weaknesses?.length || 0}
                </p>
                <p className="text-xs text-muted-foreground">Weaknesses</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {swotAnalysis.opportunities?.length || 0}
                </p>
                <p className="text-xs text-muted-foreground">Opportunities</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20">
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  {swotAnalysis.threats?.length || 0}
                </p>
                <p className="text-xs text-muted-foreground">Threats</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
