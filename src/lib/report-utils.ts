import type {
  InsightReport,
  MarketAnalysis,
  ExecutiveSummary,
  KeyInsight,
  GrowthDataPoint,
  Competition,
  CompetitionAnalysis,
  CompetitionData,
  DifferentiationOpportunity,
  Risk,
  Insight,
} from '@/types/insight'

// ============== Type Guards ==============

/**
 * Check if executiveSummary is the enhanced object type vs legacy string
 */
export function isExecutiveSummaryObject(
  summary: string | ExecutiveSummary | undefined
): summary is ExecutiveSummary {
  return typeof summary === 'object' && summary !== null && 'overview' in summary
}

/**
 * Check if market analysis has valid market size data
 */
export function hasMarketSize(analysis: MarketAnalysis | undefined): boolean {
  if (!analysis) return false

  // Check flat structure (legacy)
  if (analysis.tam || analysis.sam || analysis.som) return true

  // Check nested structure
  if (analysis.marketSize) {
    const { tam, sam, som } = analysis.marketSize
    return !!(tam || sam || som)
  }

  return false
}

/**
 * Check if executive summary has key insights
 */
export function hasKeyInsights(
  summary: string | ExecutiveSummary | undefined
): summary is ExecutiveSummary & { keyInsights: KeyInsight[] } {
  return isExecutiveSummaryObject(summary) && Array.isArray(summary.keyInsights) && summary.keyInsights.length > 0
}

/**
 * Check if market analysis has growth projections
 */
export function hasGrowthProjections(
  analysis: MarketAnalysis | undefined
): analysis is MarketAnalysis & { growthProjections: GrowthDataPoint[] } {
  return !!analysis?.growthProjections && analysis.growthProjections.length > 0
}

/**
 * Check if report is valid and has required data
 */
export function hasValidReport(report: InsightReport | undefined): report is InsightReport {
  return !!report && typeof report.executiveSummary !== 'undefined'
}

/**
 * Check if competition data is the new object format vs legacy array
 */
export function isCompetitionData(competition: CompetitionAnalysis | undefined): competition is CompetitionData {
  return (
    !!competition &&
    typeof competition === 'object' &&
    !Array.isArray(competition) &&
    'competitors' in competition
  )
}

/**
 * Check if insight has completed report
 */
export function hasCompletedReport(insight: Insight | undefined): insight is Insight & { report: InsightReport } {
  return !!insight && insight.status === 'completed' && !!insight.report
}

// ============== Safe Accessors ==============

/**
 * Get market metric value with fallback
 */
export function getMarketMetric(
  analysis: MarketAnalysis | undefined,
  metric: 'tam' | 'sam' | 'som'
): string {
  if (!analysis) return 'Data unavailable'

  // Try flat structure first (legacy)
  const flatValue = analysis[metric]
  if (flatValue) return flatValue

  // Try nested structure
  const nested = analysis.marketSize?.[metric]
  if (typeof nested === 'string') return nested
  if (typeof nested === 'object' && nested?.value) return nested.value

  return 'Data unavailable'
}

/**
 * Get CAGR value with fallback
 */
export function getCAGR(analysis: MarketAnalysis | undefined): string | number | undefined {
  if (!analysis) return undefined
  return analysis.cagr || analysis.marketSize?.cagr
}

/**
 * Get viability score from various sources
 */
export function getViabilityScore(report: InsightReport | undefined, insight?: Insight): number {
  if (!report) return 0

  // Try executive summary first
  if (isExecutiveSummaryObject(report.executiveSummary)) {
    return report.executiveSummary.viabilityScore
  }

  // Try market analysis
  if (report.marketAnalysis?.viabilityScore) {
    return report.marketAnalysis.viabilityScore
  }

  // Try insight's overall score
  if (insight?.overallScore) {
    return insight.overallScore
  }

  return 0
}

/**
 * Get viability label based on score
 */
export function getViabilityLabel(score: number): string {
  if (score >= 8) return 'High Potential'
  if (score >= 6) return 'Moderate Potential'
  if (score >= 4) return 'Low Potential'
  return 'Needs Improvement'
}

/**
 * Get viability color classes based on score
 */
export function getViabilityColor(score: number): string {
  if (score >= 8) return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
  if (score >= 6) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
  if (score >= 4) return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
  return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
}

/**
 * Get executive summary text (handles both string and object formats)
 */
export function getExecutiveSummaryText(summary: string | ExecutiveSummary | undefined): string {
  if (!summary) return 'No executive summary available.'
  if (typeof summary === 'string') return summary
  return summary.overview || 'No executive summary available.'
}

/**
 * Get competitors array (handles both array and object formats)
 */
export function getCompetitors(competition: CompetitionAnalysis | undefined): Competition[] {
  if (!competition) return []
  if (Array.isArray(competition)) return competition
  return competition.competitors || []
}

/**
 * Get differentiation opportunities from competition data
 */
export function getDifferentiationOpportunities(
  competition: CompetitionAnalysis | undefined
): DifferentiationOpportunity[] {
  if (!competition || Array.isArray(competition)) return []
  return competition.differentiationOpportunities || []
}

/**
 * Get risk level with fallback to probability
 */
export function getRiskLevel(risk: Risk): 'low' | 'medium' | 'high' {
  return risk.level || risk.probability || 'medium'
}

/**
 * Get mitigation strategy with fallback
 */
export function getMitigation(risk: Risk): string {
  return risk.mitigation || risk.mitigationStrategy || 'No mitigation strategy provided'
}

// ============== Data Generators ==============

/**
 * Generate growth projections from CAGR
 */
export function generateGrowthProjections(cagr: string | number | undefined, years: number = 5): GrowthDataPoint[] {
  if (cagr === undefined || cagr === null) return []

  let rate: number

  if (typeof cagr === 'number') {
    // If it's a number, assume it's already a percentage (e.g., 15 for 15%)
    rate = cagr / 100
  } else if (typeof cagr === 'string') {
    // Parse CAGR percentage (e.g., "15%", "15.5%", "15 percent")
    const cagrMatch = cagr.match(/(\d+(?:\.\d+)?)/);
    if (!cagrMatch) return []
    rate = parseFloat(cagrMatch[1]) / 100
  } else {
    return []
  }

  if (isNaN(rate) || rate <= 0) return []

  const currentYear = new Date().getFullYear()
  const baseValue = 100

  return Array.from({ length: years }, (_, i) => ({
    year: String(currentYear + i),
    value: Math.round(baseValue * Math.pow(1 + rate, i)),
    label: i === 0 ? 'Base' : `Year ${i}`,
  }))
}

/**
 * Calculate risk distribution by category
 */
export function calculateRiskDistribution(risks: Risk[]): { category: string; count: number; color: string }[] {
  const categories = ['technical', 'market', 'financial', 'operational'] as const
  const colors: Record<string, string> = {
    technical: 'hsl(var(--chart-1))',
    market: 'hsl(var(--chart-2))',
    financial: 'hsl(var(--chart-3))',
    operational: 'hsl(var(--chart-4))',
  }

  return categories.map((category) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1),
    count: risks.filter((r) => r.category === category).length,
    color: colors[category],
  }))
}

/**
 * Calculate risk severity breakdown
 */
export function calculateRiskSeverity(risks: Risk[]): { level: string; count: number }[] {
  const levels = ['high', 'medium', 'low'] as const

  return levels.map((level) => ({
    level: level.charAt(0).toUpperCase() + level.slice(1),
    count: risks.filter((r) => getRiskLevel(r) === level).length,
  }))
}

// ============== Fallback Defaults ==============

export const FALLBACK_KEY_INSIGHTS: KeyInsight[] = [
  {
    id: 'market-opportunity',
    type: 'opportunity',
    title: 'Market Opportunity',
    description: 'Market analysis data is being processed',
  },
  {
    id: 'problem-fit',
    type: 'strength',
    title: 'Problem-Solution Fit',
    description: 'Solution validation is in progress',
  },
  {
    id: 'differentiation',
    type: 'opportunity',
    title: 'Differentiation',
    description: 'Competitive positioning being evaluated',
  },
  {
    id: 'feasibility',
    type: 'strength',
    title: 'Implementation Feasibility',
    description: 'Technical feasibility assessment pending',
  },
]

export const FALLBACK_DIFFERENTIATION_OPPORTUNITIES: DifferentiationOpportunity[] = [
  {
    title: 'Identify Underserved Segments',
    description: 'Analyze competitor gaps to find underserved market segments.',
    priority: 'high',
  },
  {
    title: 'Enhance User Experience',
    description: 'Focus on simplicity and usability as key differentiators.',
    priority: 'medium',
  },
  {
    title: 'Develop Unique Features',
    description: 'Build capabilities that competitors lack.',
    priority: 'medium',
  },
]

// ============== Icon Mapping ==============

export const INSIGHT_TYPE_ICONS: Record<KeyInsight['type'], string> = {
  opportunity: 'TrendingUp',
  strength: 'CheckCircle2',
  challenge: 'Target',
  risk: 'AlertTriangle',
}

export const INSIGHT_TYPE_COLORS: Record<KeyInsight['type'], string> = {
  opportunity: 'bg-primary/10 text-primary',
  strength: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  challenge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  risk: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
}

// ============== Validation Helpers ==============

/**
 * Check if an array has data
 */
export function hasData<T>(arr: T[] | undefined | null): arr is T[] {
  return Array.isArray(arr) && arr.length > 0
}

/**
 * Safe array access with fallback
 */
export function safeArray<T>(arr: T[] | undefined | null, fallback: T[] = []): T[] {
  return hasData(arr) ? arr : fallback
}

/**
 * Format currency string
 */
export function formatCurrency(value: string | number | undefined): string {
  if (!value) return 'N/A'
  if (typeof value === 'string') return value
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}

/**
 * Format percentage
 */
export function formatPercentage(value: number | string | undefined): string {
  if (value === undefined || value === null) return 'N/A'
  if (typeof value === 'string') return value
  return `${value.toFixed(1)}%`
}
