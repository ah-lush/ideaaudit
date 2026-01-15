import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getRiskLevel, getMitigation, hasData } from '@/lib/report-utils'
import type { InsightReport } from '@/types/insight'
import { motion } from 'framer-motion'
import { AlertTriangle, Shield, TrendingDown, Zap } from 'lucide-react'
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

interface ReportRisksProps {
  report: InsightReport
}

export function ReportRisks({ report }: ReportRisksProps) {
  const { risks } = report

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'technical':
        return <Zap className="h-5 w-5" />
      case 'market':
        return <TrendingDown className="h-5 w-5" />
      case 'financial':
        return <AlertTriangle className="h-5 w-5" />
      case 'operational':
        return <Shield className="h-5 w-5" />
      default:
        return <AlertTriangle className="h-5 w-5" />
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-secondary text-secondary-foreground'
    }
  }

  if (!hasData(risks)) {
    return (
      <ReportEmptyState
        title="Risk Assessment Unavailable"
        description="Risk analysis is being conducted. Please check back shortly."
        icon={AlertTriangle}
      />
    )
  }

  const groupedRisks = {
    technical: risks.filter((r) => r.category === 'technical'),
    market: risks.filter((r) => r.category === 'market'),
    financial: risks.filter((r) => r.category === 'financial'),
    operational: risks.filter((r) => r.category === 'operational'),
  }

  // Calculate risk counts by level
  const riskCounts = {
    low: risks.filter((r) => getRiskLevel(r) === 'low').length,
    medium: risks.filter((r) => getRiskLevel(r) === 'medium').length,
    high: risks.filter((r) => getRiskLevel(r) === 'high').length,
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Risk Overview Summary */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Risk Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 rounded-lg bg-green-100 dark:bg-green-900/20">
                <p className="text-sm font-medium text-green-800 dark:text-green-400">Low Risk</p>
                <p className="text-2xl font-bold text-green-900 dark:text-green-300 mt-1">{riskCounts.low}</p>
              </div>
              <div className="p-4 rounded-lg bg-yellow-100 dark:bg-yellow-900/20">
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-400">Medium Risk</p>
                <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-300 mt-1">{riskCounts.medium}</p>
              </div>
              <div className="p-4 rounded-lg bg-red-100 dark:bg-red-900/20">
                <p className="text-sm font-medium text-red-800 dark:text-red-400">High Risk</p>
                <p className="text-2xl font-bold text-red-900 dark:text-red-300 mt-1">{riskCounts.high}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Risk Categories */}
      {Object.entries(groupedRisks).map(([category, categoryRisks]) => {
        if (categoryRisks.length === 0) return null

        return (
          <motion.div variants={itemVariants} key={category}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 capitalize">
                  {getCategoryIcon(category)}
                  {category} Risks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryRisks.map((risk, index) => {
                    const level = getRiskLevel(risk)
                    const mitigation = getMitigation(risk)

                    return (
                      <div key={risk.id || index} className="p-4 rounded-lg border border-border bg-secondary/20">
                        <div className="flex items-start justify-between mb-2 gap-4">
                          <div className="flex-1">
                            {risk.title && <h4 className="font-medium mb-1">{risk.title}</h4>}
                            <p className={risk.title ? 'text-sm text-muted-foreground' : 'font-medium'}>
                              {risk.description}
                            </p>
                          </div>
                          <Badge className={getLevelColor(level)} variant="secondary">
                            {level}
                          </Badge>
                        </div>
                        <div className="mt-3 pt-3 border-t border-border">
                          <p className="text-sm text-muted-foreground flex items-start gap-2">
                            <Shield className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                            <span>
                              <span className="font-medium text-foreground">Mitigation:</span> {mitigation}
                            </span>
                          </p>
                        </div>
                        {risk.severity !== undefined && (
                          <div className="mt-2 pt-2 border-t border-border">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">Severity Score:</span>
                              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${risk.severity >= 7 ? 'bg-red-500' : risk.severity >= 4 ? 'bg-yellow-500' : 'bg-green-500'}`}
                                  style={{ width: `${risk.severity * 10}%` }}
                                />
                              </div>
                              <span className="text-xs font-medium">{risk.severity}/10</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
