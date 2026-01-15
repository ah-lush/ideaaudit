import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  getExecutiveSummaryText,
  getViabilityColor,
  getViabilityLabel,
  getViabilityScore,
  hasKeyInsights,
  FALLBACK_KEY_INSIGHTS,
  INSIGHT_TYPE_COLORS,
} from '@/lib/report-utils'
import type { InsightReport, KeyInsight, Insight } from '@/types/insight'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Target, TrendingUp } from 'lucide-react'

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

// Icon mapping for insight types
const insightIcons = {
  opportunity: TrendingUp,
  strength: CheckCircle2,
  challenge: Target,
  risk: AlertTriangle,
} as const

interface ReportOverviewProps {
  report: InsightReport
  insight?: Insight
}

export function ReportOverview({ report, insight }: ReportOverviewProps) {
  // Get dynamic viability score
  const viabilityScore = getViabilityScore(report, insight)
  const viabilityLabel = getViabilityLabel(viabilityScore)
  const viabilityColor = getViabilityColor(viabilityScore)

  // Get executive summary text
  const summaryText = getExecutiveSummaryText(report.executiveSummary)

  // Get key insights (dynamic or fallback)
  const keyInsights: KeyInsight[] = hasKeyInsights(report.executiveSummary)
    ? report.executiveSummary.keyInsights
    : FALLBACK_KEY_INSIGHTS

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Executive Summary */}
      <motion.div
        variants={itemVariants}
        className="rounded-xl bg-linear-to-b from-primary/10 to-transparent p-8 border border-border"
      >
        <h2 className="text-3xl font-bold mb-4">Executive Summary</h2>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl">{summaryText}</p>
      </motion.div>

      {/* Viability Score Card */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-lg font-semibold">Overall Viability Score</h3>
                <p className="text-sm text-muted-foreground">Based on market potential, competition, and feasibility</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-primary">
                  {viabilityScore > 0 ? viabilityScore.toFixed(1) : '—'}
                </div>
                <Badge className={viabilityColor}>{viabilityLabel}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Key Insights Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {keyInsights.map((insight) => {
          const Icon = insightIcons[insight.type] || TrendingUp
          const colorClass = INSIGHT_TYPE_COLORS[insight.type] || INSIGHT_TYPE_COLORS.opportunity

          return (
            <motion.div variants={itemVariants} key={insight.id}>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${colorClass.split(' ').slice(0, 2).join(' ')}`}
                    >
                      <Icon className={`h-5 w-5 ${colorClass.split(' ').slice(2).join(' ')}`} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{insight.title}</h4>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
