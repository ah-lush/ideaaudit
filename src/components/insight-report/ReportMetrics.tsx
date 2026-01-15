import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hasData } from '@/lib/report-utils'
import type { InsightReport, KPI, Milestone, Benchmark } from '@/types/insight'
import { motion } from 'framer-motion'
import { BarChart3, Calendar, CheckCircle, Clock, Flag, Target, TrendingUp } from 'lucide-react'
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

interface ReportMetricsProps {
  report: InsightReport
}

function KPICard({ kpi }: { kpi: KPI }) {
  const categoryColors: Record<string, string> = {
    growth: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    engagement: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    revenue: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    efficiency: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    satisfaction: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
  }

  const categoryIcons: Record<string, typeof TrendingUp> = {
    growth: TrendingUp,
    engagement: Target,
    revenue: BarChart3,
    efficiency: Clock,
    satisfaction: CheckCircle,
  }

  const Icon = categoryIcons[kpi.category] || Target

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${categoryColors[kpi.category]?.split(' ').slice(0, 2).join(' ') || 'bg-secondary'}`}>
              <Icon className={`h-4 w-4 ${categoryColors[kpi.category]?.split(' ').slice(2).join(' ') || 'text-secondary-foreground'}`} />
            </div>
            <div>
              <CardTitle className="text-sm">{kpi.name}</CardTitle>
              <p className="text-xs text-muted-foreground">{kpi.trackingFrequency}</p>
            </div>
          </div>
          <Badge className={categoryColors[kpi.category]} variant="secondary">
            {kpi.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground mb-3">{kpi.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Target</p>
            <p className="text-lg font-bold">{kpi.target}</p>
          </div>
          {kpi.currentValue && (
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Current</p>
              <p className="text-lg font-bold text-primary">{kpi.currentValue}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function MilestoneCard({ milestone, index }: { milestone: Milestone; index: number }) {
  const statusColors = {
    pending: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
    'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  }

  return (
    <div className="relative pl-8 pb-6 last:pb-0">
      {/* Timeline line */}
      <div className="absolute left-3 top-6 bottom-0 w-0.5 bg-border last:hidden" />

      {/* Timeline dot */}
      <div
        className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
          milestone.status === 'completed'
            ? 'bg-green-500 text-white'
            : milestone.status === 'in-progress'
              ? 'bg-blue-500 text-white'
              : 'bg-muted text-muted-foreground'
        }`}
      >
        {milestone.status === 'completed' ? '✓' : index + 1}
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h4 className="font-medium">{milestone.name}</h4>
          <p className="text-sm text-muted-foreground mt-1">{milestone.description}</p>
          {hasData(milestone.dependencies) && (
            <div className="mt-2 flex flex-wrap gap-1">
              {milestone.dependencies.map((dep, i) => (
                <Badge key={i} variant="outline" className="text-xs">
                  {dep}
                </Badge>
              ))}
            </div>
          )}
        </div>
        <div className="text-right shrink-0">
          <Badge className={statusColors[milestone.status || 'pending']}>{milestone.status || 'pending'}</Badge>
          <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {milestone.targetDate}
          </div>
        </div>
      </div>
    </div>
  )
}

function BenchmarkRow({ benchmark }: { benchmark: Benchmark }) {
  return (
    <tr className="border-b border-border last:border-0">
      <td className="py-3 font-medium">{benchmark.metric}</td>
      <td className="py-3 text-center text-muted-foreground">{benchmark.industryAverage}</td>
      <td className="py-3 text-center text-green-600 dark:text-green-400">{benchmark.topPerformer}</td>
      <td className="py-3 text-center font-semibold text-primary">{benchmark.yourTarget}</td>
    </tr>
  )
}

export function ReportMetrics({ report }: ReportMetricsProps) {
  const { successMetrics } = report

  if (!successMetrics) {
    return (
      <ReportEmptyState
        title="Success Metrics Coming Soon"
        description="Key performance indicators, milestones, and benchmarks will be available once the full analysis is complete."
        icon={Target}
      />
    )
  }

  const { kpis, milestones, benchmarks } = successMetrics

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* KPIs Grid */}
      {hasData(kpis) && (
        <>
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Target className="h-5 w-5" />
              Key Performance Indicators
            </h3>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {kpis.map((kpi) => (
              <motion.div variants={itemVariants} key={kpi.id}>
                <KPICard kpi={kpi} />
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* Milestones Timeline */}
      {hasData(milestones) && (
        <motion.div variants={itemVariants}>
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flag className="h-5 w-5" />
                Key Milestones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="ml-3">
                {milestones.map((milestone, index) => (
                  <MilestoneCard key={milestone.id} milestone={milestone} index={index} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Benchmarks Table */}
      {hasData(benchmarks) && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Industry Benchmarks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 text-left font-medium">Metric</th>
                      <th className="py-2 text-center font-medium">Industry Avg</th>
                      <th className="py-2 text-center font-medium">Top Performer</th>
                      <th className="py-2 text-center font-medium">Your Target</th>
                    </tr>
                  </thead>
                  <tbody>
                    {benchmarks.map((benchmark, i) => (
                      <BenchmarkRow key={i} benchmark={benchmark} />
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}
