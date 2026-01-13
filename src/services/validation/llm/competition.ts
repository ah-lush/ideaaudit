import { callLLM } from './openai-client'
import type { LLMMessage } from './openai-client'

export interface CompetitionAnalysisInput {
  category: string
  description: string
  projectName: string
  marketContext?: any
  scrapedContent?: string // Optional scraped web content for context
}

export interface Competitor {
  name: string
  website?: string
  description: string
  features: string
  strengths: string[]
  weaknesses: string[]
  competitiveAdvantage: number // 0-100 (how much advantage we have)
}

export interface CompetitionAnalysisOutput {
  competitors: Competitor[]
  analysis: {
    marketSaturation: 'low' | 'medium' | 'high'
    competitiveIntensity: number // 0-100
    keyDifferentiationOpportunities: string[]
    barriersToEntry: string[]
    recommendation: string
  }
}

export async function analyzeCompetitionWithLLM(
  input: CompetitionAnalysisInput
): Promise<CompetitionAnalysisOutput> {
  const messages: LLMMessage[] = [
    {
      role: 'system',
      content: `You are a competitive intelligence expert specializing in startup analysis. Your task is to identify and analyze competitors for startup ideas.

Respond with a JSON object containing:
- competitors: array of 4-6 competitor objects, each with:
  - name: competitor name
  - website: their website URL (if known)
  - description: brief description of the competitor
  - features: key features they offer
  - strengths: array of 3-5 strengths
  - weaknesses: array of 3-5 weaknesses
  - competitiveAdvantage: score 0-100 indicating how much advantage the new project has over this competitor (higher = more advantage)
- analysis: object with:
  - marketSaturation: "low", "medium", or "high"
  - competitiveIntensity: number 0-100
  - keyDifferentiationOpportunities: array of 4-6 opportunities
  - barriersToEntry: array of 3-5 barriers
  - recommendation: strategic recommendation

Be thorough and realistic in your assessment.`,
    },
    {
      role: 'user',
      content: `Analyze the competitive landscape for:

**Project**: ${input.projectName}
**Category**: ${input.category}
**Description**: ${input.description}
${input.scrapedContent ? `
**Competitive Research Data from Web Sources**:
${input.scrapedContent}
` : ''}
Identify key competitors, analyze their strengths/weaknesses, and provide strategic recommendations for how this project can differentiate itself.${input.scrapedContent ? ' Use the scraped research data above to identify real competitors and their actual features.' : ''}`,
    },
  ]

  const response = await callLLM<CompetitionAnalysisOutput>(messages, {
    temperature: 0.6,
    responseFormat: 'json_object',
  })

  if (!response.success || !response.data) {
    throw new Error(response.error || 'Failed to analyze competition')
  }

  return response.data
}
