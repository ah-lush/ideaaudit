export type InsightStatus = 'pending' | 'in-progress' | 'completed' | 'draft' | 'archived'

export interface Insight {
  id: string
  userId: string
  projectName: string
  idea: string
  industry: string
  team: string
  status: InsightStatus
  progress?: number
  overallScore?: number
  createdAt: Date
  updatedAt: Date
  report?: InsightReport
}

// ============== Core Report Types ==============

export interface InsightReport {
  // Core sections (existing)
  executiveSummary: string | ExecutiveSummary
  marketAnalysis: MarketAnalysis
  competition: CompetitionAnalysis
  roadmap: RoadmapPhase[]
  techStack: TechRecommendation[]
  risks: Risk[]

  // New sections
  targetAudience?: TargetAudienceAnalysis
  businessModel?: BusinessModelCanvas
  goToMarket?: GoToMarketStrategy
  financialProjections?: FinancialProjections
  swotAnalysis?: SWOTAnalysis
  successMetrics?: SuccessMetrics
  fundingStrategy?: FundingStrategy

  // Metadata
  generatedAt?: string
  version?: string
}

// ============== Executive Summary ==============

export interface ExecutiveSummary {
  overview: string
  keyInsights: KeyInsight[]
  viabilityScore: number
  viabilityLabel: 'Low Potential' | 'Moderate Potential' | 'High Potential' | 'Very High Potential'
  recommendation: string
}

export interface KeyInsight {
  id: string
  type: 'opportunity' | 'strength' | 'challenge' | 'risk'
  title: string
  description: string
  icon?: string
}

// ============== Market Analysis ==============

export interface MarketAnalysis {
  // Support both old flat structure and new nested structure
  tam?: string
  sam?: string
  som?: string
  cagr?: string
  marketSize?: MarketSize
  trends?: string[]
  keyMarkets?: string[]
  growthDrivers?: string[]
  challenges?: string[]
  viabilityScore?: number
  growthProjections?: GrowthDataPoint[]
}

export interface MarketSize {
  tam?: MarketMetric | string
  sam?: MarketMetric | string
  som?: MarketMetric | string
  cagr?: string
}

export interface MarketMetric {
  value: string
  description?: string
  source?: string
}

export interface GrowthDataPoint {
  year: string
  value: number
  label?: string
}

// ============== Competition Analysis ==============

export type CompetitionAnalysis = Competition[] | CompetitionData

export interface CompetitionData {
  competitors: Competition[]
  differentiationOpportunities?: DifferentiationOpportunity[]
  marketSaturation?: 'low' | 'medium' | 'high'
  competitiveIntensity?: number
  barriersToEntry?: string[]
}

export interface Competition {
  name: string
  description: string
  strengths?: string[]
  weaknesses?: string[]
  marketShare?: string
  competitiveAdvantage?: number
  website?: string
  funding?: string
}

export interface DifferentiationOpportunity {
  title: string
  description: string
  priority?: 'high' | 'medium' | 'low'
}

// ============== Target Audience (NEW) ==============

export interface TargetAudienceAnalysis {
  primarySegments: CustomerSegment[]
  personas: UserPersona[]
  painPoints: PainPoint[]
  marketSegmentation?: PieChartData[]
}

export interface CustomerSegment {
  id: string
  name: string
  size: string
  description: string
  characteristics: string[]
  priority: 'primary' | 'secondary' | 'tertiary'
}

export interface UserPersona {
  id: string
  name: string
  role: string
  demographics: string
  goals: string[]
  frustrations: string[]
  preferredChannels: string[]
  avatar?: string
}

export interface PainPoint {
  id: string
  description: string
  severity: 'low' | 'medium' | 'high'
  currentSolutions: string[]
  opportunity: string
}

// ============== Business Model Canvas (NEW) ==============

export interface BusinessModelCanvas {
  valueProposition: string[]
  customerSegments: string[]
  channels: string[]
  customerRelationships: string[]
  revenueStreams: RevenueStream[]
  keyResources: string[]
  keyActivities: string[]
  keyPartners: string[]
  costStructure: CostItem[]
}

export interface RevenueStream {
  name: string
  type: 'subscription' | 'one-time' | 'transaction' | 'licensing' | 'advertising' | 'freemium'
  description: string
  estimatedRevenue?: string
  percentage?: number
}

export interface CostItem {
  category: 'fixed' | 'variable'
  name: string
  description: string
  estimatedCost?: string
  percentage?: number
}

// ============== Go-to-Market Strategy (NEW) ==============

export interface GoToMarketStrategy {
  launchPhases: LaunchPhase[]
  marketingChannels: MarketingChannel[]
  pricingStrategy: PricingStrategy
  distributionStrategy: string[]
  partnershipOpportunities?: string[]
}

export interface LaunchPhase {
  id: string
  name: string
  duration: string
  objectives: string[]
  tactics: string[]
  kpis: string[]
  budget?: string
}

export interface MarketingChannel {
  channel: string
  strategy: string
  estimatedROI: 'low' | 'medium' | 'high'
  priority: 'primary' | 'secondary' | 'experimental'
  budget?: string
}

export interface PricingStrategy {
  model: 'freemium' | 'subscription' | 'one-time' | 'usage-based' | 'tiered'
  tiers: PricingTier[]
  rationale: string
  competitorComparison?: string
}

export interface PricingTier {
  name: string
  price: string
  billingCycle?: string
  features: string[]
  targetSegment: string
}

// ============== Financial Projections (NEW) ==============

export interface FinancialProjections {
  revenueProjections: ProjectionDataPoint[]
  costProjections?: ProjectionDataPoint[]
  profitMargin?: ProjectionDataPoint[]
  breakEvenAnalysis: BreakEvenAnalysis
  unitEconomics: UnitEconomics
  assumptions: string[]
}

export interface ProjectionDataPoint {
  period: string
  value: number
  label?: string
}

export interface BreakEvenAnalysis {
  timeToBreakEven: string
  monthlyBreakEvenRevenue: string
  unitsToBreakEven?: number
  confidenceLevel: 'low' | 'medium' | 'high'
}

export interface UnitEconomics {
  cac: string // Customer Acquisition Cost
  ltv: string // Lifetime Value
  ltvCacRatio: number
  churnRate?: string
  paybackPeriod?: string
  averageRevenuePerUser?: string
}

// ============== SWOT Analysis (NEW) ==============

export interface SWOTAnalysis {
  strengths: SWOTItem[]
  weaknesses: SWOTItem[]
  opportunities: SWOTItem[]
  threats: SWOTItem[]
}

export interface SWOTItem {
  id: string
  title: string
  description: string
  impact: 'low' | 'medium' | 'high'
  actionable?: string
}

// ============== Success Metrics (NEW) ==============

export interface SuccessMetrics {
  kpis: KPI[]
  milestones: Milestone[]
  benchmarks?: Benchmark[]
}

export interface KPI {
  id: string
  name: string
  description: string
  target: string
  currentValue?: string
  category: 'growth' | 'engagement' | 'revenue' | 'efficiency' | 'satisfaction'
  trackingFrequency: 'daily' | 'weekly' | 'monthly' | 'quarterly'
}

export interface Milestone {
  id: string
  name: string
  description: string
  targetDate: string
  dependencies?: string[]
  status?: 'pending' | 'in-progress' | 'completed'
}

export interface Benchmark {
  metric: string
  industryAverage: string
  topPerformer: string
  yourTarget: string
}

// ============== Funding Strategy (NEW) ==============

export interface FundingStrategy {
  recommendedRound?: FundingRound
  fundingTimeline: FundingTimelineItem[]
  useOfFunds: UseOfFunds[]
  investorProfile: string[]
  runwayAnalysis: RunwayAnalysis
}

export interface FundingRound {
  stage: 'pre-seed' | 'seed' | 'series-a' | 'series-b' | 'bootstrapping'
  targetAmount: string
  valuationRange: string
  timing: string
  rationale: string
}

export interface FundingTimelineItem {
  milestone: string
  fundingNeeded: string
  timing: string
  purpose: string
}

export interface UseOfFunds {
  category: string
  amount: string
  percentage: number
  description: string
}

export interface RunwayAnalysis {
  currentRunway?: string
  postFundingRunway: string
  burnRate: string
  recommendations: string[]
}

// ============== Roadmap ==============

export interface RoadmapPhase {
  id?: string
  name?: string
  phase?: string
  title?: string
  duration: string
  description?: string
  objectives?: string[]
  keyDeliverables?: string[]
  milestones?: string[]
  resources?: string[]
  estimatedCost?: string
  kpis?: string[]
}

// ============== Tech Stack ==============

export interface TechRecommendation {
  category: string
  recommendation?: string
  recommendations?: TechItem[]
  alternatives?: string[]
  justification?: string
  feasibility?: number
}

export interface TechItem {
  name: string
  reason: string
  complexity?: 'low' | 'medium' | 'high'
}

// ============== Risks ==============

export interface Risk {
  id?: string
  category?: 'technical' | 'market' | 'financial' | 'operational'
  title?: string
  level?: 'low' | 'medium' | 'high'
  probability?: 'low' | 'medium' | 'high'
  severity?: number
  description: string
  mitigation?: string
  mitigationStrategy?: string
}

// ============== Chart Data Types ==============

export interface PieChartData {
  name: string
  value: number
  color?: string
}

export interface RadarChartData {
  subject: string
  value: number
  fullMark: number
}

export interface BarChartData {
  name: string
  value: number
  color?: string
}
