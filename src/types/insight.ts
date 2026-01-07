export type InsightStatus = 'pending' | 'in-progress' | 'completed'

export interface Insight {
  id: string
  userId: string
  userName: string
  projectName: string
  idea: string
  industry: string
  team: string
  status: InsightStatus
  progress: number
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
  tam: string // Total Addressable Market
  sam: string // Serviceable Addressable Market
  som: string // Serviceable Obtainable Market
  cagr: string // Compound Annual Growth Rate
  trends: string[]
  keyMarkets: string[]
}

export interface Competition {
  name: string
  description: string
  strengths: string[]
  weaknesses: string[]
  marketShare: string
}

export interface RoadmapPhase {
  phase: string
  title: string
  duration: string
  milestones: string[]
  resources: string[]
}

export interface TechRecommendation {
  category: string
  recommendations: {
    name: string
    reason: string
    complexity: 'low' | 'medium' | 'high'
  }[]
}

export interface Risk {
  category: 'technical' | 'market' | 'financial' | 'operational'
  level: 'low' | 'medium' | 'high'
  description: string
  mitigation: string
}
