import { callLLM } from './openai-client'
import type { LLMMessage } from './openai-client'

export interface MarketAnalysisInput {
  category: string
  description: string
  projectName: string
  queries: string[]
  scrapedContent?: string // Optional scraped web content for context
}

export interface MarketAnalysisOutput {
  marketSize: {
    tam?: string // e.g., "$50B"
    sam?: string
    som?: string
    cagr?: string // e.g., "12.5%"
  }
  trends: string[]
  keyMarkets: string[]
  growthDrivers: string[]
  challenges: string[]
  viabilityScore: number // 0-100
}

export async function analyzeMarketDataWithLLM(
  input: MarketAnalysisInput
): Promise<MarketAnalysisOutput> {
  const messages: LLMMessage[] = [
    {
      role: 'system',
      content: `You are an expert market research analyst specializing in startup and industry analysis. Your task is to analyze market opportunities and provide detailed, data-driven insights.

Respond with a JSON object containing:
- marketSize: object with tam (Total Addressable Market), sam (Serviceable Addressable Market), som (Serviceable Obtainable Market), and cagr (Compound Annual Growth Rate)
- trends: array of 5-7 key market trends
- keyMarkets: array of 3-5 geographic or demographic market segments
- growthDrivers: array of 4-6 factors driving market growth
- challenges: array of 4-6 key challenges in the market
- viabilityScore: number from 0-100 indicating overall market viability

Base your analysis on the provided queries and your knowledge of the industry. Be specific and realistic with market size estimates.`,
    },
    {
      role: 'user',
      content: `Analyze the market opportunity for:

**Project**: ${input.projectName}
**Category**: ${input.category}
**Description**: ${input.description}

**Research Queries**:
${input.queries.map(q => `- ${q}`).join('\n')}
${input.scrapedContent ? `
**Research Data from Web Sources**:
${input.scrapedContent}
` : ''}
Provide comprehensive market analysis with specific metrics and actionable insights.${input.scrapedContent ? ' Use the scraped research data above to inform your analysis with real market data.' : ''}`,
    },
  ]

  const response = await callLLM<MarketAnalysisOutput>(messages, {
    temperature: 0.5,
    responseFormat: 'json_object',
  })

  if (!response.success || !response.data) {
    throw new Error(response.error || 'Failed to analyze market data')
  }

  return response.data
}
