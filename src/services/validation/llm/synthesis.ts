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

Respond with a JSON object containing a complete InsightReport with:
- executiveSummary: compelling 2-3 paragraph summary including viability assessment, key opportunities, main challenges, and overall recommendation
- marketAnalysis: complete market analysis object with marketSize, trends, keyMarkets, growthDrivers, challenges, viabilityScore
- competition: array of competitor analyses with name, description, strengths, weaknesses, competitiveAdvantage
- roadmap: array of development phases with id, name, duration, objectives, keyDeliverables, milestones, estimatedCost, kpis
- techStack: array of tech recommendations with category, recommendation, alternatives, justification, feasibility
- risks: array of risk assessments with id, category, title, description, probability, severity, mitigationStrategy

The report should be comprehensive, actionable, and provide clear guidance for the entrepreneur.`,
    },
    {
      role: 'user',
      content: `Synthesize a comprehensive validation report for:

**Project**: ${input.projectName}
**Category**: ${input.category}
**Description**: ${input.description}
**Team**: ${input.teamSize} people

**Analysis Data Available**:
- Market Analysis: ${input.marketAnalysis ? JSON.stringify(input.marketAnalysis).slice(0, 500) + '...' : 'Not available'}
- Competition: ${input.competitiveAnalysis ? JSON.stringify(input.competitiveAnalysis).slice(0, 500) + '...' : 'Not available'}
- Tech Recommendations: ${input.techRecommendations ? JSON.stringify(input.techRecommendations).slice(0, 500) + '...' : 'Not available'}
- Risk Assessment: ${input.riskAssessment ? JSON.stringify(input.riskAssessment).slice(0, 500) + '...' : 'Not available'}
- Roadmap: ${input.roadmap ? JSON.stringify(input.roadmap).slice(0, 500) + '...' : 'Not available'}

Create a comprehensive, professional validation report that synthesizes all findings into clear, actionable insights.`,
    },
  ]

  const response = await callLLM<SynthesisOutput>(messages, {
    temperature: 0.6,
    maxTokens: 6000,
    responseFormat: 'json_object',
  })

  if (!response.success || !response.data) {
    throw new Error(response.error || 'Failed to synthesize report')
  }

  return response.data
}
