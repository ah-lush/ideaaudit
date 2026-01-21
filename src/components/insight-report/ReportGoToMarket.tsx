import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hasData } from '@/lib/report-utils'
import type { InsightReport, LaunchPhase, MarketingChannel, PricingTier } from '@/types/insight'
import { motion } from 'framer-motion'
import { Clock, DollarSign, Megaphone, Rocket, Target, Truck } from 'lucide-react'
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

interface ReportGoToMarketProps {
  report: InsightReport
}

function LaunchPhaseCard({ phase, index }: { phase: LaunchPhase; index: number }) {
  return (
    <div className="relative pl-8 pb-8 last:pb-0">
      {/* Timeline line */}
      <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-border last:hidden" />

      {/* Timeline dot */}
      <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs font-medium text-primary-foreground">
        {index + 1}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <CardTitle className="text-base">{phase.name}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Clock className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{phase.duration}</span>
              </div>
            </div>
            {phase.budget && (
              <Badge variant="outline" className="shrink-0">
                {phase.budget}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {hasData(phase.objectives) && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">Objectives</p>
              <ul className="space-y-1">
                {phase.objectives.map((obj, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="text-primary">•</span>
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasData(phase.tactics) && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">Key Tactics</p>
              <div className="flex flex-wrap gap-1">
                {phase.tactics.map((tactic, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {tactic}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {hasData(phase.kpis) && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">KPIs</p>
              <ul className="space-y-1">
                {phase.kpis.map((kpi, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                    <Target className="h-3 w-3 mt-0.5 text-primary shrink-0" />
                    {kpi}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function ChannelCard({ channel }: { channel: MarketingChannel }) {
  const roiColors = {
    high: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    low: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  }

  const priorityColors = {
    primary: 'border-green-500',
    secondary: 'border-blue-500',
    experimental: 'border-orange-500',
  }

  return (
    <Card className={`border-l-4 ${priorityColors[channel.priority]}`}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-sm">{channel.channel}</CardTitle>
          <Badge className={roiColors[channel.estimatedROI]}>ROI: {channel.estimatedROI}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-2">{channel.strategy}</p>
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {channel.priority}
          </Badge>
          {channel.budget && <span className="text-xs text-muted-foreground">{channel.budget}</span>}
        </div>
      </CardContent>
    </Card>
  )
}

function PricingTierCard({ tier }: { tier: PricingTier }) {
  return (
    <Card>
      <CardHeader className="pb-3 text-center">
        <CardTitle className="text-lg">{tier.name}</CardTitle>
        <div className="mt-2">
          <span className="text-3xl font-bold">{tier.price}</span>
          {tier.billingCycle && <span className="text-muted-foreground">/{tier.billingCycle}</span>}
        </div>
        <p className="text-xs text-muted-foreground mt-1">{tier.targetSegment}</p>
      </CardHeader>
      <CardContent>
        {hasData(tier.features) && (
          <ul className="space-y-2">
            {tier.features.map((feature, i) => (
              <li key={i} className="text-sm flex items-start gap-2">
                <span className="text-green-500">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

export function ReportGoToMarket({ report }: ReportGoToMarketProps) {
  const { goToMarket } = report

  if (!goToMarket) {
    return (
      <ReportEmptyState
        title="Go-to-Market Strategy Coming Soon"
        description="The go-to-market section will provide launch phases, marketing channels, and pricing strategy recommendations once the full analysis is complete."
        icon={Rocket}
      />
    )
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Launch Phases Timeline */}
      {hasData(goToMarket.launchPhases) && (
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <Rocket className="h-5 w-5" />
            Launch Phases
          </h3>
          <div className="ml-3">
            {goToMarket.launchPhases.map((phase, index) => (
              <LaunchPhaseCard key={phase.id} phase={phase} index={index} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Marketing Channels */}
      {hasData(goToMarket.marketingChannels) && (
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-4 mt-8">
            <Megaphone className="h-5 w-5" />
            Marketing Channels
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {goToMarket.marketingChannels.map((channel, i) => (
              <ChannelCard key={i} channel={channel} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Pricing Strategy */}
      {goToMarket.pricingStrategy && (
        <motion.div variants={itemVariants}>
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Pricing Strategy
              </CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <Badge>{goToMarket.pricingStrategy.model}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{goToMarket.pricingStrategy.rationale}</p>

              {goToMarket.pricingStrategy.competitorComparison && (
                <div className="p-3 rounded-lg bg-secondary/50">
                  <p className="text-xs font-medium mb-1">Competitor Comparison</p>
                  <p className="text-sm text-muted-foreground">{goToMarket.pricingStrategy.competitorComparison}</p>
                </div>
              )}

              {hasData(goToMarket.pricingStrategy.tiers) && (
                <div className="grid gap-4 md:grid-cols-3 mt-4">
                  {goToMarket.pricingStrategy.tiers.map((tier, i) => (
                    <PricingTierCard key={i} tier={tier} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Distribution Strategy */}
      {hasData(goToMarket.distributionStrategy) && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Distribution Strategy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {goToMarket.distributionStrategy.map((strategy, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span className="text-sm">{strategy}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}
