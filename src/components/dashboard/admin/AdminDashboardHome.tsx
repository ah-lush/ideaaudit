import { ADMIN_DASHBOARD_STATS } from '@/data/stats'
import { ChartCard } from '@/components/dashboard/shared/ChartCard'
import { StatCard } from '../shared/StatCard'
import { motion, type Variants } from 'framer-motion'
import { Activity, BarChart3, CheckCircle2, Clock, Loader2, TrendingUp, Users } from 'lucide-react'
import {
  Bar,
  BarChart,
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

const insightsData = [
  { month: 'Sep', insights: 15 },
  { month: 'Oct', insights: 22 },
  { month: 'Nov', insights: 28 },
  { month: 'Dec', insights: 35 },
  { month: 'Jan', insights: 42 },
  { month: 'Feb', insights: 56 },
]

const usersData = [
  { month: 'Sep', users: 5 },
  { month: 'Oct', users: 12 },
  { month: 'Nov', users: 18 },
  { month: 'Dec', users: 25 },
  { month: 'Jan', users: 35 },
  { month: 'Feb', users: 45 },
]

const statusData = [
  { name: 'Completed', value: ADMIN_DASHBOARD_STATS.completedInsights, color: '#22c55e' },
  { name: 'In Progress', value: ADMIN_DASHBOARD_STATS.inProgressInsights, color: '#3b82f6' },
  { name: 'Pending', value: ADMIN_DASHBOARD_STATS.pendingInsights, color: '#eab308' },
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
    value: ADMIN_DASHBOARD_STATS.totalInsights,
    trend: { value: 15, isPositive: true },
    icon: BarChart3,
    color: 'primary' as const,
  },
  {
    title: 'Completed',
    value: ADMIN_DASHBOARD_STATS.completedInsights,
    trend: { value: 12, isPositive: true },
    icon: CheckCircle2,
    color: 'success' as const,
  },
  {
    title: 'In Progress',
    value: ADMIN_DASHBOARD_STATS.inProgressInsights,
    icon: Loader2,
    color: 'info' as const,
  },
  {
    title: 'Pending',
    value: ADMIN_DASHBOARD_STATS.pendingInsights,
    icon: Clock,
    color: 'warning' as const,
  },
  {
    title: 'Total Users',
    value: ADMIN_DASHBOARD_STATS.totalUsers,
    trend: { value: 20, isPositive: true },
    icon: Users,
    color: 'success' as const,
  },
  {
    title: 'Active Users',
    value: ADMIN_DASHBOARD_STATS.activeUsers,
    trend: { value: 8, isPositive: true },
    icon: TrendingUp,
    color: 'primary' as const,
  },
]

export function AdminDashboardHome() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8 p-4 md:p-6 lg:p-8">
      <motion.div variants={itemVariants} className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Activity className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Admin Dashboard</h1>
            <p className="text-muted-foreground">Overview of platform insights and users</p>
          </div>
        </div>
      </motion.div>

      <motion.div variants={containerVariants} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 ">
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

      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <ChartCard title="Insights Overview" icon={BarChart3} className="lg:col-span-2" delay={0.3}>
            <div className="h-64 w-full overflow-hidden">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={insightsData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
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

          <ChartCard title="Status Distribution" icon={Activity} delay={0.4}>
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

        <ChartCard title="User Growth Trend" icon={Users} delay={0.5}>
          <div className="h-72 w-full overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usersData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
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
                <Bar
                  dataKey="users"
                  fill="hsl(var(--primary))"
                  radius={[6, 6, 0, 0]}
                  className="transition-opacity hover:opacity-80"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </motion.div>
  )
}
