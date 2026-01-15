import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hasData } from '@/lib/report-utils'
import type { InsightReport, CustomerSegment, UserPersona, PainPoint } from '@/types/insight'
import { motion } from 'framer-motion'
import { AlertCircle, Target, User, Users } from 'lucide-react'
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

interface ReportTargetAudienceProps {
  report: InsightReport
}

function SegmentCard({ segment }: { segment: CustomerSegment }) {
  const priorityColors = {
    primary: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    secondary: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    tertiary: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{segment.name}</CardTitle>
          <Badge className={priorityColors[segment.priority]}>{segment.priority}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">{segment.size}</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm mb-3">{segment.description}</p>
        {hasData(segment.characteristics) && (
          <div className="flex flex-wrap gap-1">
            {segment.characteristics.map((char, i) => (
              <Badge key={i} variant="outline" className="text-xs">
                {char}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function PersonaCard({ persona }: { persona: UserPersona }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-base">{persona.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{persona.role}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{persona.demographics}</p>

        {hasData(persona.goals) && (
          <div>
            <p className="text-xs font-medium text-green-600 dark:text-green-400 mb-2">Goals</p>
            <ul className="space-y-1">
              {persona.goals.map((goal, i) => (
                <li key={i} className="text-xs flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-muted-foreground">{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasData(persona.frustrations) && (
          <div>
            <p className="text-xs font-medium text-red-600 dark:text-red-400 mb-2">Frustrations</p>
            <ul className="space-y-1">
              {persona.frustrations.map((frustration, i) => (
                <li key={i} className="text-xs flex items-start gap-2">
                  <span className="text-red-600">✗</span>
                  <span className="text-muted-foreground">{frustration}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasData(persona.preferredChannels) && (
          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground mb-1">Preferred Channels</p>
            <div className="flex flex-wrap gap-1">
              {persona.preferredChannels.map((channel, i) => (
                <Badge key={i} variant="secondary" className="text-xs">
                  {channel}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function PainPointCard({ painPoint }: { painPoint: PainPoint }) {
  const severityColors = {
    high: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  }

  return (
    <div className="p-4 rounded-lg border border-border bg-secondary/20">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-start gap-2">
          <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5 shrink-0" />
          <p className="text-sm font-medium">{painPoint.description}</p>
        </div>
        <Badge className={severityColors[painPoint.severity]}>{painPoint.severity}</Badge>
      </div>

      {hasData(painPoint.currentSolutions) && (
        <div className="mb-2">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium">Current solutions:</span> {painPoint.currentSolutions.join(', ')}
          </p>
        </div>
      )}

      <div className="pt-2 border-t border-border">
        <p className="text-xs">
          <span className="font-medium text-primary">Opportunity:</span>{' '}
          <span className="text-muted-foreground">{painPoint.opportunity}</span>
        </p>
      </div>
    </div>
  )
}

export function ReportTargetAudience({ report }: ReportTargetAudienceProps) {
  const { targetAudience } = report

  if (!targetAudience) {
    return (
      <ReportEmptyState
        title="Target Audience Analysis Coming Soon"
        description="The target audience section will provide detailed customer segments, user personas, and pain point analysis once the full analysis is complete."
        icon={Users}
      />
    )
  }

  const hasAnyData =
    hasData(targetAudience.primarySegments) ||
    hasData(targetAudience.personas) ||
    hasData(targetAudience.painPoints)

  if (!hasAnyData) {
    return (
      <ReportEmptyState
        title="Target Audience Analysis Pending"
        description="Customer segmentation and persona analysis is being generated."
        icon={Users}
      />
    )
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Customer Segments */}
      {hasData(targetAudience.primarySegments) && (
        <>
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Target className="h-5 w-5" />
              Customer Segments
            </h3>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {targetAudience.primarySegments.map((segment) => (
              <motion.div variants={itemVariants} key={segment.id}>
                <SegmentCard segment={segment} />
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* User Personas */}
      {hasData(targetAudience.personas) && (
        <>
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold flex items-center gap-2 mb-4 mt-8">
              <User className="h-5 w-5" />
              User Personas
            </h3>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2">
            {targetAudience.personas.map((persona) => (
              <motion.div variants={itemVariants} key={persona.id}>
                <PersonaCard persona={persona} />
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* Pain Points */}
      {hasData(targetAudience.painPoints) && (
        <motion.div variants={itemVariants}>
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Key Pain Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {targetAudience.painPoints.map((painPoint) => (
                  <PainPointCard key={painPoint.id} painPoint={painPoint} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}
