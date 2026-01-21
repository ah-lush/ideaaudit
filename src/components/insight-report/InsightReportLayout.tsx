import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Insight } from '@/types/insight'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { ReportBusinessModel } from './ReportBusinessModel'
import { ReportCompetition } from './ReportCompetition'
import { ReportFinancials } from './ReportFinancials'
import { ReportFunding } from './ReportFunding'
import { ReportGoToMarket } from './ReportGoToMarket'
import { ReportHeader } from './ReportHeader'
import { ReportMarketAnalysis } from './ReportMarketAnalysis'
import { ReportMetrics } from './ReportMetrics'
import { ReportOverview } from './ReportOverview'
import { ReportRisks } from './ReportRisks'
import { ReportRoadmap } from './ReportRoadmap'
import { ReportSWOT } from './ReportSWOT'
import { ReportTargetAudience } from './ReportTargetAudience'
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

// Report categories configuration
const REPORT_CATEGORIES = {
  analysis: {
    label: 'Analysis',
    sections: [
      { id: 'overview', label: 'Overview' },
      { id: 'market', label: 'Market' },
      { id: 'audience', label: 'Audience' },
      { id: 'swot', label: 'SWOT' },
    ],
  },
  strategy: {
    label: 'Strategy',
    sections: [
      { id: 'business', label: 'Business Model' },
      { id: 'gtm', label: 'Go-to-Market' },
      { id: 'competition', label: 'Competition' },
    ],
  },
  planning: {
    label: 'Planning',
    sections: [
      { id: 'roadmap', label: 'Roadmap' },
      { id: 'tech', label: 'Tech Stack' },
      { id: 'financials', label: 'Financials' },
    ],
  },
  execution: {
    label: 'Execution',
    sections: [
      { id: 'risks', label: 'Risks' },
      { id: 'metrics', label: 'Metrics' },
      { id: 'funding', label: 'Funding' },
    ],
  },
} as const

type CategoryKey = keyof typeof REPORT_CATEGORIES
type SectionId = (typeof REPORT_CATEGORIES)[CategoryKey]['sections'][number]['id']

interface InsightReportLayoutProps {
  insight: Insight
}

export function InsightReportLayout({ insight }: InsightReportLayoutProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('analysis')
  const [activeSection, setActiveSection] = useState<SectionId>('overview')

  const hasReport = insight.status === 'completed' && insight.report

  const handleCategoryChange = (category: string) => {
    const cat = category as CategoryKey
    setActiveCategory(cat)
    // Set to first section of the new category
    setActiveSection(REPORT_CATEGORIES[cat].sections[0].id)
  }

  const renderSection = () => {
    if (!insight.report) return null

    switch (activeSection) {
      // Analysis
      case 'overview':
        return <ReportOverview report={insight.report} insight={insight} />
      case 'market':
        return <ReportMarketAnalysis report={insight.report} />
      case 'audience':
        return <ReportTargetAudience report={insight.report} />
      case 'swot':
        return <ReportSWOT report={insight.report} />
      // Strategy
      case 'business':
        return <ReportBusinessModel report={insight.report} />
      case 'gtm':
        return <ReportGoToMarket report={insight.report} />
      case 'competition':
        return <ReportCompetition report={insight.report} />
      // Planning
      case 'roadmap':
        return <ReportRoadmap report={insight.report} />
      case 'tech':
        return <ReportTechStack report={insight.report} />
      case 'financials':
        return <ReportFinancials report={insight.report} />
      // Execution
      case 'risks':
        return <ReportRisks report={insight.report} />
      case 'metrics':
        return <ReportMetrics report={insight.report} />
      case 'funding':
        return <ReportFunding report={insight.report} />
      default:
        return null
    }
  }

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
          <div className="space-y-6">
            {/* Main Category Tabs */}
            <Tabs value={activeCategory} onValueChange={handleCategoryChange} className="w-full">
              <div className="overflow-x-auto pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 scrollbar-hide">
                <TabsList className="inline-flex min-w-max gap-1 lg:w-auto">
                  {Object.entries(REPORT_CATEGORIES).map(([key, category]) => (
                    <TabsTrigger key={key} value={key} className="whitespace-nowrap px-4">
                      {category.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Sub-navigation Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {REPORT_CATEGORIES[activeCategory].sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      activeSection === section.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>

              {/* Content Area */}
              <div className="mt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSection}
                    variants={tabVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    {renderSection()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </Tabs>
          </div>
        )}
      </main>
    </div>
  )
}
