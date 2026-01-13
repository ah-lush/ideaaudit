import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { InsightReport } from '@/types/insight'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock, MapPin, Users } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

interface ReportRoadmapProps {
  report: InsightReport
}

export function ReportRoadmap({ report }: ReportRoadmapProps) {
  const { roadmap } = report

  const getPhaseColor = (phase?: string) => {
    if (!phase) return 'bg-secondary'
    switch (phase.toLowerCase()) {
      case 'mvp':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
      case 'beta':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      case 'launch':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'scale':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      default:
        return 'bg-secondary'
    }
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

        {roadmap.map((phase, index) => {
          const phaseName = phase.phase || phase.name || `Phase ${index + 1}`
          const phaseTitle = phase.title || phase.name || `Phase ${index + 1}`
          const milestones: Array<string | { milestone: string; date?: string }> =
            phase.milestones || phase.keyDeliverables || []

          return (
            <motion.div variants={itemVariants} key={phase.id || index} className="relative flex gap-6 pb-8 last:pb-0">
              <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center">
                <div
                  className={`h-16 w-16 rounded-full ${getPhaseColor(
                    phaseName,
                  )} border-4 border-background flex items-center justify-center font-bold text-lg`}
                >
                  {index + 1}
                </div>
              </div>

              <Card className="flex-1">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge className={getPhaseColor(phaseName)}>{phaseName}</Badge>
                      <CardTitle className="text-xl mt-2">{phaseTitle}</CardTitle>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {phase.duration}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {milestones.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2 flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Key Milestones
                      </p>
                      <ul className="space-y-2">
                        {milestones.map((milestone, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                            <span>{typeof milestone === 'string' ? milestone : milestone.milestone}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {phase.resources && phase.resources.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Team Resources
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {phase.resources.map((resource, i) => (
                          <span key={i} className="rounded-full border border-border bg-secondary px-3 py-1 text-sm">
                            {resource}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
