import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { InsightReport } from '@/types/insight'
import { motion } from 'framer-motion'
import { Building2, CheckCircle2, TrendingUp, XCircle } from 'lucide-react'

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

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {competition.map((competitor) => (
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
                </div>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <p className="text-sm text-muted-foreground">{competitor.description}</p>

                {competitor.strengths && competitor.strengths.length > 0 && (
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

                {competitor.weaknesses && competitor.weaknesses.length > 0 && (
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
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Your Differentiation Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-secondary/50">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0 text-xs font-medium">
                  1
                </div>
                <div>
                  <p className="font-medium">Focus on underserved segments</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Target markets that competitors are overlooking or underserving
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-secondary/50">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0 text-xs font-medium">
                  2
                </div>
                <div>
                  <p className="font-medium">Superior user experience</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Competitors have complex interfaces - focus on simplicity and delight
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-secondary/50">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0 text-xs font-medium">
                  3
                </div>
                <div>
                  <p className="font-medium">Unique features</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Develop capabilities that competitors lack or don't do well
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
