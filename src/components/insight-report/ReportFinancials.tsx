import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hasData } from '@/lib/report-utils'
import type { InsightReport } from '@/types/insight'
import { motion } from 'framer-motion'
import { BarChart3, Calculator, Clock, DollarSign, TrendingUp, Users } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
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

interface ReportFinancialsProps {
  report: InsightReport
}

export function ReportFinancials({ report }: ReportFinancialsProps) {
  const { financialProjections } = report

  if (!financialProjections) {
    return (
      <ReportEmptyState
        title="Financial Projections Coming Soon"
        description="Financial analysis including revenue projections, break-even analysis, and unit economics will be available once the full analysis is complete."
        icon={DollarSign}
      />
    )
  }

  const { revenueProjections, costProjections, breakEvenAnalysis, unitEconomics, assumptions } = financialProjections

  // Combine revenue and cost data for chart
  const chartData = revenueProjections?.map((rev, i) => ({
    period: rev.period,
    revenue: rev.value,
    costs: costProjections?.[i]?.value || 0,
    profit: rev.value - (costProjections?.[i]?.value || 0),
  })) || []

  const confidenceColors = {
    high: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    low: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Unit Economics Dashboard */}
      {unitEconomics && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Unit Economics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="p-4 rounded-lg bg-secondary/50 text-center">
                  <Users className="h-5 w-5 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-bold">{unitEconomics.cac}</p>
                  <p className="text-xs text-muted-foreground">Customer Acquisition Cost</p>
                </div>

                <div className="p-4 rounded-lg bg-secondary/50 text-center">
                  <DollarSign className="h-5 w-5 mx-auto text-green-500 mb-2" />
                  <p className="text-2xl font-bold">{unitEconomics.ltv}</p>
                  <p className="text-xs text-muted-foreground">Lifetime Value</p>
                </div>

                <div className="p-4 rounded-lg bg-secondary/50 text-center">
                  <TrendingUp className="h-5 w-5 mx-auto text-blue-500 mb-2" />
                  <p className="text-2xl font-bold">{unitEconomics.ltvCacRatio.toFixed(1)}x</p>
                  <p className="text-xs text-muted-foreground">LTV:CAC Ratio</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {unitEconomics.ltvCacRatio >= 3 ? '(Healthy)' : unitEconomics.ltvCacRatio >= 1 ? '(Needs improvement)' : '(Critical)'}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-secondary/50 text-center">
                  <Clock className="h-5 w-5 mx-auto text-orange-500 mb-2" />
                  <p className="text-2xl font-bold">{unitEconomics.paybackPeriod || 'N/A'}</p>
                  <p className="text-xs text-muted-foreground">Payback Period</p>
                </div>
              </div>

              {/* Additional metrics */}
              <div className="grid gap-4 md:grid-cols-2 mt-4">
                {unitEconomics.churnRate && (
                  <div className="p-3 rounded-lg border border-border">
                    <p className="text-xs text-muted-foreground">Monthly Churn Rate</p>
                    <p className="text-lg font-semibold">{unitEconomics.churnRate}</p>
                  </div>
                )}
                {unitEconomics.averageRevenuePerUser && (
                  <div className="p-3 rounded-lg border border-border">
                    <p className="text-xs text-muted-foreground">Avg Revenue Per User</p>
                    <p className="text-lg font-semibold">{unitEconomics.averageRevenuePerUser}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Revenue Projection Chart */}
      {hasData(chartData) && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Revenue Projections
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorCosts" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                    <XAxis
                      dataKey="period"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                      stroke="hsl(var(--border))"
                    />
                    <YAxis
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                      stroke="hsl(var(--border))"
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      name="Revenue"
                      stroke="hsl(var(--primary))"
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                    />
                    {costProjections && (
                      <Area
                        type="monotone"
                        dataKey="costs"
                        name="Costs"
                        stroke="hsl(var(--destructive))"
                        fillOpacity={1}
                        fill="url(#colorCosts)"
                      />
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Break-Even Analysis */}
      {breakEvenAnalysis && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Break-Even Analysis
                </CardTitle>
                <Badge className={confidenceColors[breakEvenAnalysis.confidenceLevel]}>
                  {breakEvenAnalysis.confidenceLevel} confidence
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 text-center">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {breakEvenAnalysis.timeToBreakEven}
                  </p>
                  <p className="text-xs text-muted-foreground">Time to Break-Even</p>
                </div>

                <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-center">
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {breakEvenAnalysis.monthlyBreakEvenRevenue}
                  </p>
                  <p className="text-xs text-muted-foreground">Monthly Revenue Required</p>
                </div>

                {breakEvenAnalysis.unitsToBreakEven !== undefined && (
                  <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-center">
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {breakEvenAnalysis.unitsToBreakEven.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">Units to Break-Even</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Assumptions */}
      {hasData(assumptions) && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">Key Assumptions</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {assumptions.map((assumption, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    <span className="text-muted-foreground">{assumption}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-4 italic">
                Note: Financial projections are estimates based on market analysis and should be validated with actual data.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}
