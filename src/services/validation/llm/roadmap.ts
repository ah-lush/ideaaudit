import { callLLM } from './openai-client'
import type { LLMMessage } from './openai-client'

export interface RoadmapGenerationInput {
  category: string
  description: string
  projectName: string
  teamSize: number
  marketContext?: any
  techContext?: any
}

export interface RoadmapPhase {
  id: string
  name: string
  duration: string // e.g., "2-3 months"
  description: string
  objectives: string[]
  keyDeliverables: string[]
  milestones: {
    name: string
    target: string
  }[]
  resources: {
    type: string
    count: number
  }[]
  dependencies: string[] // IDs of phases this depends on
  estimatedCost?: string
  kpis: {
    metric: string
    target: string
  }[]
}

export interface RoadmapGenerationOutput {
  phases: RoadmapPhase[]
  totalDuration: string
  totalEstimatedCost: string
  criticalPath: string[] // Phase IDs in order
  goToMarketStrategy: string
  successMetrics: {
    metric: string
    target: string
    timeframe: string
  }[]
}

export async function generateRoadmapWithLLM(
  input: RoadmapGenerationInput
): Promise<RoadmapGenerationOutput> {
  const messages: LLMMessage[] = [
    {
      role: 'system',
      content: `You are a product management and startup strategy expert. Your task is to create a comprehensive development and go-to-market roadmap.

Respond with a JSON object containing:
- phases: array of 5-7 development phases, each with:
  - id: unique identifier (e.g., "phase-1")
  - name: phase name (e.g., "Market Research & Validation", "MVP Development")
  - duration: estimated duration (e.g., "2-3 months")
  - description: phase description
  - objectives: array of 3-5 key objectives
  - keyDeliverables: array of 4-6 deliverables
  - milestones: array of 2-4 specific milestones with targets
  - resources: array of resource requirements (e.g., {"type": "Developers", "count": 2})
  - dependencies: array of phase IDs this phase depends on
  - estimatedCost: estimated cost for this phase
  - kpis: array of 2-3 key performance indicators
- totalDuration: overall project duration
- totalEstimatedCost: total estimated cost range
- criticalPath: array of phase IDs representing the critical path
- goToMarketStrategy: brief go-to-market strategy
- successMetrics: array of 4-6 overall success metrics

Consider the team size (${input.teamSize} people), market context, and technical requirements.`,
    },
    {
      role: 'user',
      content: `Create a comprehensive roadmap for:

**Project**: ${input.projectName}
**Category**: ${input.category}
**Description**: ${input.description}
**Team Size**: ${input.teamSize} people

Provide detailed phases with realistic timelines, resource requirements, and clear milestones for building and launching this product.`,
    },
  ]

  const response = await callLLM<RoadmapGenerationOutput>(messages, {
    temperature: 0.5,
    responseFormat: 'json_object',
  })

  if (!response.success || !response.data) {
    throw new Error(response.error || 'Failed to generate roadmap')
  }

  return response.data
}
