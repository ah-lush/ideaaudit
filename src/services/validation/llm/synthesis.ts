import { callLLM } from './openai-client'
import type { LLMMessage } from './openai-client'
import type { InsightReport } from '@/types/insight'

export interface SynthesisInput {
  projectName: string
  description: string
  category: string
  teamSize: number
  marketAnalysis?: any
  competitiveAnalysis?: any
  techRecommendations?: any
  riskAssessment?: any
  roadmap?: any
}

export interface SynthesisOutput extends InsightReport {}

export async function synthesizeReportWithLLM(
  input: SynthesisInput
): Promise<SynthesisOutput> {
  const messages: LLMMessage[] = [
    {
      role: 'system',
      content: `You are an expert business analyst and startup advisor. Your task is to synthesize all research and analysis into a comprehensive, actionable validation report.

Respond with a JSON object containing a complete InsightReport with ALL of these sections:

1. executiveSummary (object):
   - overview: string (2-3 paragraph compelling summary)
   - keyInsights: array of { id, type: "strength"|"opportunity"|"risk"|"recommendation", title, description, impact: "high"|"medium"|"low" }
   - viabilityScore: number (0-100)
   - viabilityLabel: string ("High Potential", "Moderate Potential", "Needs Work", or "High Risk")
   - recommendation: string (actionable next step)

2. marketAnalysis (object):
   - marketSize: { tam: { value, description }, sam: { value, description }, som: { value, description }, cagr: string }
   - trends: string[]
   - keyMarkets: string[]
   - growthDrivers: string[]
   - challenges: string[]
   - viabilityScore: number

3. targetAudience (object):
   - primarySegments: array of { id, name, description, size, characteristics: string[], needs: string[] }
   - personas: array of { id, name, role, age, goals: string[], painPoints: string[], behaviors: string[] }
   - painPoints: array of { id, problem, severity: "high"|"medium"|"low", currentSolution, opportunity }
   - marketSegmentation: array of { name, value (percentage), fill (CSS color like "hsl(var(--chart-1))") }

4. swotAnalysis (object):
   - strengths: array of { id, title, description, impact: "high"|"medium"|"low", actionable?: string }
   - weaknesses: array of { id, title, description, impact: "high"|"medium"|"low", actionable?: string }
   - opportunities: array of { id, title, description, impact: "high"|"medium"|"low", actionable?: string }
   - threats: array of { id, title, description, impact: "high"|"medium"|"low", actionable?: string }

5. businessModel (object):
   - valueProposition: string[]
   - customerSegments: string[]
   - channels: string[]
   - customerRelationships: string[]
   - revenueStreams: array of { id, name, type, description, potential: "high"|"medium"|"low" }
   - keyResources: string[]
   - keyActivities: string[]
   - keyPartners: string[]
   - costStructure: array of { id, category, description, type: "fixed"|"variable", priority: "high"|"medium"|"low" }

6. goToMarketStrategy (object):
   - launchPhases: array of { id, name, duration, objectives: string[], activities: string[], metrics: string[] }
   - marketingChannels: array of { id, channel, type: "paid"|"organic"|"referral", priority: "high"|"medium"|"low", estimatedCost, expectedROI }
   - pricingStrategy: { model, tiers: array of { name, price, features: string[], target } }
   - distributionStrategy: string[]

7. competition (array of objects):
   - name, description, strengths: string[], weaknesses: string[], marketShare?: string, competitiveAdvantage: number (0-100)

8. roadmap (array of objects):
   - id, name, duration, objectives: string[], keyDeliverables: string[], milestones: string[], estimatedCost, kpis: string[]

9. techStack (array of objects):
   - category, recommendation, alternatives: string[], justification, feasibility: number (0-100)

10. financialProjections (object):
    - revenueProjections: array of { period, revenue, costs, profit }
    - breakEvenAnalysis: { timeToBreakEven, requiredRevenue, assumptions: string[] }
    - unitEconomics: { cac, ltv, ltvCacRatio, paybackPeriod }
    - assumptions: string[]

11. risks (array of objects):
    - id, category: "technical"|"market"|"financial"|"operational", title, description, probability: "high"|"medium"|"low", severity: number (1-10), mitigationStrategy

12. successMetrics (object):
    - kpis: array of { id, name, description, target, current?: number, unit }
    - milestones: array of { id, name, description, targetDate, status: "pending"|"in_progress"|"completed" }
    - benchmarks: array of { metric, industryAverage, targetValue, description }

13. fundingStrategy (object):
    - recommendedRound: { type: "Pre-seed"|"Seed"|"Series A", amount, valuation, timeline }
    - fundingTimeline: array of { round, amount, timing, milestones: string[] }
    - useOfFunds: array of { category, percentage, description }
    - runwayAnalysis: { currentRunway, projectedRunway, burnRate, recommendations: string[] }

The report should be comprehensive, data-driven, and provide clear guidance for the entrepreneur.`,
    },
    {
      role: 'user',
      content: `Synthesize a comprehensive validation report for:

**Project**: ${input.projectName}
**Category**: ${input.category}
**Description**: ${input.description}
**Team**: ${input.teamSize} people

**Analysis Data Available**:
- Market Analysis: ${input.marketAnalysis ? JSON.stringify(input.marketAnalysis).slice(0, 800) + '...' : 'Not available'}
- Competition: ${input.competitiveAnalysis ? JSON.stringify(input.competitiveAnalysis).slice(0, 800) + '...' : 'Not available'}
- Tech Recommendations: ${input.techRecommendations ? JSON.stringify(input.techRecommendations).slice(0, 800) + '...' : 'Not available'}
- Risk Assessment: ${input.riskAssessment ? JSON.stringify(input.riskAssessment).slice(0, 800) + '...' : 'Not available'}
- Roadmap: ${input.roadmap ? JSON.stringify(input.roadmap).slice(0, 800) + '...' : 'Not available'}

Create a comprehensive, professional validation report with ALL 13 sections filled with realistic, actionable data.`,
    },
  ]

  const response = await callLLM<SynthesisOutput>(messages, {
    temperature: 0.6,
    maxTokens: 12000,
    responseFormat: 'json_object',
  })

  if (!response.success || !response.data) {
    throw new Error(response.error || 'Failed to synthesize report')
  }

  return response.data
}
