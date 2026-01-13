import { callLLM } from './openai-client'
import type { LLMMessage } from './openai-client'

export interface RiskAssessmentInput {
  category: string
  description: string
  projectName: string
  marketContext?: any
  competitorContext?: any
  scrapedContent?: string // Optional scraped web content for context
}

export interface Risk {
  id: string
  category: 'market' | 'technical' | 'financial' | 'operational' | 'legal' | 'team'
  title: string
  description: string
  probability: 'low' | 'medium' | 'high'
  severity: number // 0-100
  impact: string
  mitigationStrategy: string
  indicators: string[] // early warning signs
}

export interface RiskAssessmentOutput {
  risks: Risk[]
  overallRiskLevel: 'low' | 'medium' | 'high'
  riskScore: number // 0-100
  criticalRisks: string[] // IDs of critical risks
  recommendations: string[]
}

export async function analyzeRisksWithLLM(
  input: RiskAssessmentInput
): Promise<RiskAssessmentOutput> {
  const messages: LLMMessage[] = [
    {
      role: 'system',
      content: `You are a risk assessment specialist for startups and new ventures. Your task is to identify potential risks and provide mitigation strategies.

Respond with a JSON object containing:
- risks: array of 8-12 risk objects, each with:
  - id: unique identifier (e.g., "risk-1")
  - category: "market", "technical", "financial", "operational", "legal", or "team"
  - title: brief risk title
  - description: detailed risk description
  - probability: "low", "medium", or "high"
  - severity: number 0-100 (impact severity)
  - impact: description of impact if risk materializes
  - mitigationStrategy: specific steps to mitigate this risk
  - indicators: array of 2-4 early warning signs
- overallRiskLevel: "low", "medium", or "high"
- riskScore: overall risk score 0-100
- criticalRisks: array of risk IDs that are most critical
- recommendations: array of 4-6 strategic recommendations

Consider the specific category, market conditions, competitive landscape, and typical startup failure patterns.`,
    },
    {
      role: 'user',
      content: `Assess risks for:

**Project**: ${input.projectName}
**Category**: ${input.category}
**Description**: ${input.description}
${input.scrapedContent ? `
**Risk Research Data from Web Sources** (startup failures, industry risks, community insights):
${input.scrapedContent}
` : ''}
Provide comprehensive risk assessment covering all risk categories with specific, actionable mitigation strategies.${input.scrapedContent ? ' Use the scraped research data above to identify real-world risks and failure patterns relevant to this project.' : ''}`,
    },
  ]

  const response = await callLLM<RiskAssessmentOutput>(messages, {
    temperature: 0.6,
    responseFormat: 'json_object',
  })

  if (!response.success || !response.data) {
    throw new Error(response.error || 'Failed to assess risks')
  }

  return response.data
}
