import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { InsightReport } from '@/types/insight'
import { motion } from 'framer-motion'
import { Globe, Lightbulb, TrendingUp } from 'lucide-react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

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

interface ReportMarketAnalysisProps {
  report: InsightReport
}

const mockGrowthData = [
  { year: '2024', value: 100 },
  { year: '2025', value: 118 },
  { year: '2026', value: 140 },
  { year: '2027', value: 166 },
  { year: '2028', value: 197 },
]

export function ReportMarketAnalysis({ report }: ReportMarketAnalysisProps) {
  const { marketAnalysis } = report

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Addressable Market (TAM)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{marketAnalysis.tam}</div>
              <p className="text-xs text-muted-foreground mt-1">Global market opportunity</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Serviceable Addressable Market (SAM)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{marketAnalysis.sam}</div>
              <p className="text-xs text-muted-foreground mt-1">Reachable market segment</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Serviceable Obtainable Market (SOM)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{marketAnalysis.som}</div>
              <p className="text-xs text-muted-foreground mt-1">Realistic target market</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Market Growth Projection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <span className="text-3xl font-bold">{marketAnalysis.cagr}</span>
              <span className="text-muted-foreground ml-2">CAGR</span>
            </div>
            <div className="h-64 w-full overflow-hidden">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockGrowthData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                  <XAxis
                    dataKey="year"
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
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))', r: 3, strokeWidth: 2 }}
                    activeDot={{ r: 5, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Key Markets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {marketAnalysis.keyMarkets.map((market) => (
                <div key={market} className="rounded-full border border-border bg-secondary px-4 py-2">
                  {market}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Key Market Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {marketAnalysis.trends.map((trend, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-sm">{trend}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
