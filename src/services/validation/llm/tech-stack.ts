import { callLLM } from './openai-client'
import type { LLMMessage } from './openai-client'

export interface TechStackAnalysisInput {
  category: string
  description: string
  competitorContext?: any
  teamSize?: number
  scrapedContent?: string // Optional scraped web content for context
}

export interface TechRecommendation {
  category: string // e.g., "Frontend", "Backend", "Database"
  recommendation: string
  alternatives: string[]
  justification: string
  learningCurve: 'low' | 'medium' | 'high'
  communitySupport: 'low' | 'medium' | 'high'
  scalability: 'low' | 'medium' | 'high'
  estimatedCost: 'free' | 'low' | 'medium' | 'high'
  feasibility: number // 0-100
}

export interface SimilarProject {
  name: string
  description: string
  techStack: string[]
  url?: string
}

export interface TechStackAnalysisOutput {
  similarProjects: SimilarProject[]
  recommendations: TechRecommendation[]
  architectureRecommendation: {
    type: string // e.g., "Monolithic", "Microservices", "Serverless"
    justification: string
    deploymentStrategy: string
  }
  developmentTimeline: {
    mvp: string // e.g., "3-4 months"
    fullProduct: string
  }
}

export async function analyzeTechStackWithLLM(
  input: TechStackAnalysisInput
): Promise<TechStackAnalysisOutput> {
  const messages: LLMMessage[] = [
    {
      role: 'system',
      content: `You are a technical architect and startup advisor specializing in technology stack selection. Your task is to recommend appropriate technologies for building the described product.

Respond with a JSON object containing:
- similarProjects: array of 3-5 similar projects with their tech stacks
- recommendations: array of tech recommendations, each with:
  - category: e.g., "Frontend", "Backend", "Database", "Infrastructure"
  - recommendation: specific technology recommendation
  - alternatives: array of alternative technologies
  - justification: why this recommendation was made
  - learningCurve: "low", "medium", or "high"
  - communitySupport: "low", "medium", or "high"
  - scalability: "low", "medium", or "high"
  - estimatedCost: "free", "low", "medium", or "high"
  - feasibility: score 0-100
- architectureRecommendation: object with:
  - type: architecture pattern (e.g., "Monolithic", "Microservices", "Serverless")
  - justification: reasoning
  - deploymentStrategy: recommended deployment approach
- developmentTimeline: object with:
  - mvp: estimated time to build MVP
  - fullProduct: estimated time for full product

Consider the team size, complexity, scalability needs, and time to market.`,
    },
    {
      role: 'user',
      content: `Recommend a technology stack for:

**Project Category**: ${input.category}
**Description**: ${input.description}
${input.teamSize ? `**Team Size**: ${input.teamSize} people` : ''}
${input.scrapedContent ? `
**Tech Stack Research Data from Web Sources**:
${input.scrapedContent}
` : ''}
Provide comprehensive recommendations covering all aspects of the technology stack, including development timeline estimates.${input.scrapedContent ? ' Use the scraped research data above to inform your recommendations with real-world tech stack patterns.' : ''}`,
    },
  ]

  const response = await callLLM<TechStackAnalysisOutput>(messages, {
    temperature: 0.5,
    responseFormat: 'json_object',
  })

  if (!response.success || !response.data) {
    throw new Error(response.error || 'Failed to analyze tech stack')
  }

  return response.data
}
