import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Insight } from '@/types/insight'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { ReportCompetition } from './ReportCompetition'
import { ReportHeader } from './ReportHeader'
import { ReportMarketAnalysis } from './ReportMarketAnalysis'
import { ReportOverview } from './ReportOverview'
import { ReportRisks } from './ReportRisks'
import { ReportRoadmap } from './ReportRoadmap'
import { ReportTechStack } from './ReportTechStack'

const tabVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

interface InsightReportLayoutProps {
  insight: Insight
}

export function InsightReportLayout({ insight }: InsightReportLayoutProps) {
  const [activeTab, setActiveTab] = useState('overview')

  const hasReport = insight.status === 'completed' && insight.report

  return (
    <div className="min-h-screen bg-background">
      <ReportHeader insight={insight} />
      <main className="container mx-auto px-4 py-8">
        {!hasReport ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
              {insight.status === 'pending' ? (
                <span className="text-2xl">⏳</span>
              ) : (
                <span className="text-2xl animate-spin">⚙️</span>
              )}
            </div>
            <h2 className="text-xl font-semibold mb-2">
              {insight.status === 'pending' ? 'Your insight is being analyzed' : 'Analysis in progress'}
            </h2>
            <p className="text-muted-foreground max-w-md">
              {insight.status === 'pending'
                ? 'We are processing your project idea. This usually takes 5-10 minutes.'
                : `Our AI is currently analyzing your idea. Progress: ${insight.progress}%`}
            </p>
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="overflow-x-auto pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 scrollbar-hide">
              <TabsList className="inline-grid min-w-max gap-2 grid-cols-6 lg:w-auto lg:grid-flow-col lg:gap-0 px-2">
                <TabsTrigger value="overview" className="whitespace-nowrap">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="market" className="whitespace-nowrap">
                  Market
                </TabsTrigger>
                <TabsTrigger value="competition" className="whitespace-nowrap">
                  Competition
                </TabsTrigger>
                <TabsTrigger value="roadmap" className="whitespace-nowrap">
                  Roadmap
                </TabsTrigger>
                <TabsTrigger value="tech" className="whitespace-nowrap">
                  Tech Stack
                </TabsTrigger>
                <TabsTrigger value="risks" className="whitespace-nowrap">
                  Risks
                </TabsTrigger>
              </TabsList>
            </div>

            <AnimatePresence mode="wait">
              <TabsContent value="overview" className="space-y-6">
                <motion.div variants={tabVariants} initial="hidden" animate="visible" exit="exit" key="overview">
                  <ReportOverview report={insight.report!} />
                </motion.div>
              </TabsContent>

              <TabsContent value="market" className="space-y-6">
                <motion.div variants={tabVariants} initial="hidden" animate="visible" exit="exit" key="market">
                  <ReportMarketAnalysis report={insight.report!} />
                </motion.div>
              </TabsContent>

              <TabsContent value="competition" className="space-y-6">
                <motion.div variants={tabVariants} initial="hidden" animate="visible" exit="exit" key="competition">
                  <ReportCompetition report={insight.report!} />
                </motion.div>
              </TabsContent>

              <TabsContent value="roadmap" className="space-y-6">
                <motion.div variants={tabVariants} initial="hidden" animate="visible" exit="exit" key="roadmap">
                  <ReportRoadmap report={insight.report!} />
                </motion.div>
              </TabsContent>

              <TabsContent value="tech" className="space-y-6">
                <motion.div variants={tabVariants} initial="hidden" animate="visible" exit="exit" key="tech">
                  <ReportTechStack report={insight.report!} />
                </motion.div>
              </TabsContent>

              <TabsContent value="risks" className="space-y-6">
                <motion.div variants={tabVariants} initial="hidden" animate="visible" exit="exit" key="risks">
                  <ReportRisks report={insight.report!} />
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        )}
      </main>
    </div>
  )
}
