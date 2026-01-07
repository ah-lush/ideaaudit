import { Button } from '@/components/ui/button'
import { USER_DASHBOARD_STATS } from '@/data/stats'
import { Link } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { BarChart3, CheckCircle2, Clock, Loader2, Plus } from 'lucide-react'
import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartCard } from '../shared/ChartCard'
import { StatCard } from '../shared/StatCard'

const chartData = [
  { month: 'Sep', insights: 2 },
  { month: 'Oct', insights: 3 },
  { month: 'Nov', insights: 4 },
  { month: 'Dec', insights: 2 },
  { month: 'Jan', insights: 6 },
  { month: 'Feb', insights: 8 },
]

const statusData = [
  { name: 'Completed', value: USER_DASHBOARD_STATS.completedInsights, color: '#22c55e' },
  { name: 'In Progress', value: USER_DASHBOARD_STATS.inProgressInsights, color: '#3b82f6' },
  { name: 'Pending', value: USER_DASHBOARD_STATS.pendingInsights, color: '#eab308' },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
}

const statCardData = [
  {
    title: 'Total Insights',
    value: USER_DASHBOARD_STATS.totalInsights,
    trend: { value: 12, isPositive: true },
    icon: BarChart3,
    color: 'primary' as const,
  },
  {
    title: 'Completed',
    value: USER_DASHBOARD_STATS.completedInsights,
    trend: { value: 8, isPositive: true },
    icon: CheckCircle2,
    color: 'success' as const,
  },
  {
    title: 'In Progress',
    value: USER_DASHBOARD_STATS.inProgressInsights,
    icon: Loader2,
    color: 'info' as const,
  },
  {
    title: 'Pending',
    value: USER_DASHBOARD_STATS.pendingInsights,
    icon: Clock,
    color: 'warning' as const,
  },
]

export function UserDashboardHome() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
          <p className="text-muted-foreground">Here's what's happening with your insights.</p>
        </div>
        <Link to="/dashboard/insights">
          <Button className="shrink-0">
            <Plus className="h-4 w-4 mr-2" />
            Create New Insight
          </Button>
        </Link>
      </motion.div>

      <motion.div variants={containerVariants} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statCardData.map((stat) => (
          <motion.div key={stat.title} variants={itemVariants} className="h-full">
            <StatCard
              title={stat.title}
              value={stat.value}
              trend={stat.trend ?? undefined}
              icon={stat.icon}
              color={stat.color}
            />
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        <ChartCard title="Insights Over Time" icon={BarChart3} className="h-full" delay={0.3}>
          <div className="h-64 w-full overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                  stroke="hsl(var(--border))"
                  interval={0}
                />
                <YAxis
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                  stroke="hsl(var(--border))"
                  width={30}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="insights"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))', r: 3, strokeWidth: 2 }}
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Status Breakdown" icon={Clock} className="h-full" delay={0.4}>
          <div className="py-4 h-64 w-full overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius="30%"
                  outerRadius="65%"
                  paddingAngle={2}
                  dataKey="value"
                  label={false}
                  labelLine={false}
                  minAngle={15}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} className="transition-opacity hover:opacity-80" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => [value, '']}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} verticalAlign="bottom" iconType="circle" height={24} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <motion.div variants={itemVariants} className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recent Insights</h3>
          <button className="text-sm text-primary hover:underline">View all</button>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Your recent insights will appear here.</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
