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
  report?: InsightReport // Full report when completed
}

export interface InsightReport {
  executiveSummary: string
  marketAnalysis: MarketAnalysis
  competition: Competition[]
  roadmap: RoadmapPhase[]
  techStack: TechRecommendation[]
  risks: Risk[]
}

export interface MarketAnalysis {
  marketSize?: {
    tam?: string // Total Addressable Market
    sam?: string // Serviceable Addressable Market
    som?: string // Serviceable Obtainable Market
    cagr?: string // Compound Annual Growth Rate
  }
  trends?: string[]
  keyMarkets?: string[]
  growthDrivers?: string[]
  challenges?: string[]
  viabilityScore?: number
}

export interface Competition {
  name: string
  description: string
  strengths?: string[]
  weaknesses?: string[]
  marketShare?: string
  competitiveAdvantage?: number
}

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

export interface TechRecommendation {
  category: string
  recommendation?: string
  recommendations?: {
    name: string
    reason: string
    complexity?: 'low' | 'medium' | 'high'
  }[]
  alternatives?: string[]
  justification?: string
  feasibility?: number
}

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
