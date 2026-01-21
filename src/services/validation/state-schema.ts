import { z } from 'zod'

export const scrapedIndustryReportSchema = z.object({
  source: z.string(),
  url: z.string(),
  content: z.string(),
  scrapedAt: z.date(),
})

export const marketSizeSchema = z.object({
  tam: z.string().optional(), // Total Addressable Market
  sam: z.string().optional(), // Serviceable Addressable Market
  som: z.string().optional(), // Serviceable Obtainable Market
  cagr: z.string().optional(), // Compound Annual Growth Rate
})

export const competitorDataSchema = z.object({
  name: z.string(),
  url: z.string(),
  description: z.string(),
  productDetails: z.string(),
})

// Progress stages
export const PROGRESS_STAGES = {
  initializing: 0,
  orchestrator: 5,
  market_research: 25,
  competition: 45,
  tech_stack: 60,
  risk_assessment: 75,
  roadmap: 85,
  synthesis: 100,
} as const

export type ProgressStage = keyof typeof PROGRESS_STAGES

// Main validation state schema
export const ValidationStateSchema = z.object({
  // Input
  projectName: z.string(),
  description: z.string(),
  category: z.string(),
  peopleInvolved: z.number(),
  userId: z.string(),
  validationId: z.string(),

  // Progress tracking
  progress: z.number().min(0).max(100).default(0),
  currentStage: z.string().default('initializing'),

  // Scraped data (populated by nodes)
  marketData: z
    .object({
      industryReports: z.array(scrapedIndustryReportSchema).default([]),
      marketSize: marketSizeSchema.optional(),
      trends: z.array(z.string()).default([]),
      keyMarkets: z.array(z.string()).default([]),
    })
    .optional(),

  competitorData: z
    .object({
      competitors: z.array(competitorDataSchema).default([]),
      competitiveAnalysis: z.array(z.any()).optional(),
    })
    .optional(),

  techStackData: z
    .object({
      similarProjects: z.array(z.any()).default([]),
      recommendations: z.array(z.any()).optional(),
    })
    .optional(),

  riskData: z
    .object({
      risks: z.array(z.any()).optional(),
    })
    .optional(),

  roadmapData: z
    .object({
      phases: z.array(z.any()).optional(),
    })
    .optional(),

  // Final report
  finalReport: z
    .object({
      executiveSummary: z.string().optional(),
      marketAnalysis: z.any().optional(),
      competition: z.array(z.any()).optional(),
      roadmap: z.array(z.any()).optional(),
      techStack: z.array(z.any()).optional(),
      risks: z.array(z.any()).optional(),
    })
    .optional(),

  // Missing fields used by orchestrator and synthesis
  researchQueries: z.array(z.string()).optional(),
  scrapingStrategy: z
    .object({
      sources: z.array(z.string()),
      priority: z.enum(['high', 'medium', 'low']),
    })
    .optional(),
  overallScore: z.number().min(0).max(100).optional(),

  // Error tracking
  errors: z
    .array(
      z.object({
        node: z.string(),
        error: z.string(),
        timestamp: z.date(),
      }),
    )
    .default([]),
})

export type ValidationState = z.infer<typeof ValidationStateSchema>

// Helper function to create initial state
export function createInitialState(input: {
  projectName: string
  description: string
  category: string
  peopleInvolved: number
  userId: string
  validationId: string
}): ValidationState {
  return {
    projectName: input.projectName,
    description: input.description,
    category: input.category,
    peopleInvolved: input.peopleInvolved,
    userId: input.userId,
    validationId: input.validationId,
    progress: 0,
    currentStage: 'initializing',
    errors: [],
  }
}

// Helper to update progress
export function updateProgress(
  state: ValidationState,
  stage: ProgressStage,
  additionalData?: Partial<ValidationState>,
): ValidationState {
  return {
    ...state,
    progress: PROGRESS_STAGES[stage],
    currentStage: stage,
    ...additionalData,
  }
}

// Helper to add error
export function addError(state: ValidationState, node: string, error: string): ValidationState {
  return {
    ...state,
    errors: [
      ...state.errors,
      {
        node,
        error,
        timestamp: new Date(),
      },
    ],
  }
}
