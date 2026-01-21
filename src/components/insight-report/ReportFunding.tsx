import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hasData } from '@/lib/report-utils'
import type { InsightReport } from '@/types/insight'
import { motion } from 'framer-motion'
import { Banknote, Calendar, Clock, DollarSign, PiggyBank, Users } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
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

interface ReportFundingProps {
  report: InsightReport
}

const CHART_COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
]

export function ReportFunding({ report }: ReportFundingProps) {
  const { fundingStrategy } = report

  if (!fundingStrategy) {
    return (
      <ReportEmptyState
        title="Funding Strategy Coming Soon"
        description="Funding recommendations, use of funds breakdown, and runway analysis will be available once the full analysis is complete."
        icon={Banknote}
      />
    )
  }

  const { recommendedRound, fundingTimeline, useOfFunds, investorProfile, runwayAnalysis } = fundingStrategy

  const stageColors: Record<string, string> = {
    'pre-seed': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    seed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    'series-a': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    'series-b': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    bootstrapping: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  }

  // Prepare data for pie chart
  const pieData = useOfFunds?.map((item) => ({
    name: item.category,
    value: item.percentage,
    amount: item.amount,
  })) || []

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Recommended Round */}
      {recommendedRound && (
        <motion.div variants={itemVariants}>
          <Card className="border-primary/30 bg-primary/5">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  Recommended Funding Round
                </CardTitle>
                <Badge className={stageColors[recommendedRound.stage]}>{recommendedRound.stage}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3 mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Target Amount</p>
                  <p className="text-2xl font-bold text-primary">{recommendedRound.targetAmount}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Valuation Range</p>
                  <p className="text-2xl font-bold">{recommendedRound.valuationRange}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Timing</p>
                  <p className="text-2xl font-bold">{recommendedRound.timing}</p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-background border border-border">
                <p className="text-sm">{recommendedRound.rationale}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Use of Funds */}
      {hasData(useOfFunds) && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PiggyBank className="h-5 w-5" />
                Use of Funds
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {/* Pie Chart */}
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                          fontSize: '12px',
                        }}
                        formatter={(value: number, name: string) => [`${value}%`, name]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Legend / Details */}
                <div className="space-y-3">
                  {useOfFunds.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                      <div
                        className="w-3 h-3 rounded-full mt-1 shrink-0"
                        style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">{item.category}</p>
                          <p className="text-sm font-bold">{item.percentage}%</p>
                        </div>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                        <p className="text-xs font-medium mt-1">{item.amount}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Runway Analysis */}
      {runwayAnalysis && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Runway Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3 mb-4">
                {runwayAnalysis.currentRunway && (
                  <div className="p-4 rounded-lg bg-secondary/50 text-center">
                    <p className="text-2xl font-bold">{runwayAnalysis.currentRunway}</p>
                    <p className="text-xs text-muted-foreground">Current Runway</p>
                  </div>
                )}
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 text-center">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {runwayAnalysis.postFundingRunway}
                  </p>
                  <p className="text-xs text-muted-foreground">Post-Funding Runway</p>
                </div>
                <div className="p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-center">
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{runwayAnalysis.burnRate}</p>
                  <p className="text-xs text-muted-foreground">Monthly Burn Rate</p>
                </div>
              </div>

              {hasData(runwayAnalysis.recommendations) && (
                <div className="mt-4 p-4 rounded-lg border border-border">
                  <p className="text-sm font-medium mb-2">Recommendations</p>
                  <ul className="space-y-2">
                    {runwayAnalysis.recommendations.map((rec, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span className="text-muted-foreground">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Funding Timeline */}
      {hasData(fundingTimeline) && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Funding Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {fundingTimeline.map((item, index) => (
                  <div key={index} className="relative pl-8 pb-4 last:pb-0">
                    {/* Timeline line */}
                    <div className="absolute left-3 top-6 bottom-0 w-0.5 bg-border last:hidden" />

                    {/* Timeline dot */}
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs font-medium text-primary-foreground">
                      {index + 1}
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-medium">{item.milestone}</h4>
                        <p className="text-sm text-muted-foreground">{item.purpose}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-bold text-primary">{item.fundingNeeded}</p>
                        <p className="text-xs text-muted-foreground">{item.timing}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Investor Profile */}
      {hasData(investorProfile) && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Ideal Investor Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {investorProfile.map((profile, i) => (
                  <Badge key={i} variant="secondary" className="text-sm py-1.5">
                    {profile}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}
