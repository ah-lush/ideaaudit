import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { InsightReport } from '@/types/insight'
import { motion } from 'framer-motion'
import { Code, Layers } from 'lucide-react'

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

interface ReportTechStackProps {
  report: InsightReport
}

export function ReportTechStack({ report }: ReportTechStackProps) {
  const { techStack } = report

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default:
        return 'bg-secondary'
    }
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {techStack.map((category) => {
          // Handle both old format (recommendations array) and new format (recommendation string)
          const recommendations = category.recommendations ||
            (category.recommendation ? [{
              name: category.recommendation,
              reason: category.justification || '',
              complexity: 'medium' as const
            }] : [])

          return (
            <motion.div variants={itemVariants} key={category.category}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="h-5 w-5" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recommendations.map((rec, idx) => (
                      <div
                        key={rec.name || idx}
                        className="flex items-start gap-3 p-4 rounded-lg border border-border bg-secondary/20"
                      >
                        <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                          <Code className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium">{rec.name}</p>
                            {rec.complexity && (
                              <Badge className={getComplexityColor(rec.complexity)} variant="secondary">
                                {rec.complexity}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{rec.reason}</p>
                          {category.alternatives && category.alternatives.length > 0 && (
                            <div className="mt-2">
                              <p className="text-xs text-muted-foreground">
                                Alternatives: {category.alternatives.join(', ')}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Complexity Guide</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-3">
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Low</Badge>
                <span className="text-sm text-muted-foreground">Quick to implement, widely adopted</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                  Medium
                </Badge>
                <span className="text-sm text-muted-foreground">Requires some expertise, good documentation</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">High</Badge>
                <span className="text-sm text-muted-foreground">Specialized skills, significant investment</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
