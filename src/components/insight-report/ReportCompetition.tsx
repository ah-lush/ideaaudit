import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  getCompetitors,
  getDifferentiationOpportunities,
  hasData,
  FALLBACK_DIFFERENTIATION_OPPORTUNITIES,
} from '@/lib/report-utils'
import type { InsightReport, DifferentiationOpportunity } from '@/types/insight'
import { motion } from 'framer-motion'
import { Building2, CheckCircle2, Lightbulb, XCircle } from 'lucide-react'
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

interface ReportCompetitionProps {
  report: InsightReport
}

export function ReportCompetition({ report }: ReportCompetitionProps) {
  const { competition } = report

  // Get competitors array (handles both array and object formats)
  const competitors = getCompetitors(competition)

  // Get differentiation opportunities from data or use intelligent fallback
  const differentiationOpportunities = getDifferentiationOpportunities(competition)
  const hasRealOpportunities = hasData(differentiationOpportunities)

  // Use real data if available, otherwise use fallback
  const opportunities: DifferentiationOpportunity[] = hasRealOpportunities
    ? differentiationOpportunities
    : FALLBACK_DIFFERENTIATION_OPPORTUNITIES

  if (!hasData(competitors)) {
    return (
      <ReportEmptyState
        title="Competition Analysis Unavailable"
        description="Competitor data is being analyzed. Please check back shortly."
        icon={Building2}
      />
    )
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Competitors Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {competitors.map((competitor) => (
          <motion.div variants={itemVariants} key={competitor.name}>
            <Card className="flex h-full flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                      <Building2 className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{competitor.name}</CardTitle>
                      {competitor.marketShare && (
                        <p className="text-xs text-muted-foreground mt-0.5">{competitor.marketShare} market share</p>
                      )}
                    </div>
                  </div>
                  {competitor.competitiveAdvantage !== undefined && (
                    <Badge
                      variant="outline"
                      className={
                        competitor.competitiveAdvantage >= 70
                          ? 'border-green-500 text-green-600'
                          : competitor.competitiveAdvantage >= 40
                            ? 'border-yellow-500 text-yellow-600'
                            : 'border-red-500 text-red-600'
                      }
                    >
                      {competitor.competitiveAdvantage}%
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <p className="text-sm text-muted-foreground">{competitor.description}</p>

                {hasData(competitor.strengths) && (
                  <div>
                    <p className="text-xs font-medium text-green-600 dark:text-green-400 mb-2 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      Strengths
                    </p>
                    <ul className="space-y-1">
                      {competitor.strengths.map((strength, i) => (
                        <li key={i} className="text-xs flex items-start gap-2">
                          <span className="text-green-600 dark:text-green-400 mt-0.5">✓</span>
                          <span className="text-muted-foreground">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {hasData(competitor.weaknesses) && (
                  <div>
                    <p className="text-xs font-medium text-red-600 dark:text-red-400 mb-2 flex items-center gap-1">
                      <XCircle className="h-3 w-3" />
                      Weaknesses
                    </p>
                    <ul className="space-y-1">
                      {competitor.weaknesses.map((weakness, i) => (
                        <li key={i} className="text-xs flex items-start gap-2">
                          <span className="text-red-600 dark:text-red-400 mt-0.5">✗</span>
                          <span className="text-muted-foreground">{weakness}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {competitor.website && (
                  <div className="pt-2 border-t border-border">
                    <a
                      href={competitor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline"
                    >
                      Visit website →
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Differentiation Opportunities */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Your Differentiation Opportunities
              </CardTitle>
              {!hasRealOpportunities && (
                <Badge variant="outline" className="text-xs">
                  Suggested
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {opportunities.map((opportunity, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-secondary/50">
                  <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0 text-xs font-medium text-primary-foreground">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{opportunity.title}</p>
                      {opportunity.priority && (
                        <Badge
                          variant="outline"
                          className={
                            opportunity.priority === 'high'
                              ? 'border-green-500 text-green-600'
                              : opportunity.priority === 'medium'
                                ? 'border-yellow-500 text-yellow-600'
                                : 'border-muted text-muted-foreground'
                          }
                        >
                          {opportunity.priority}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{opportunity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
