import { StateGraph, END, START, Annotation } from '@langchain/langgraph'
import type { ValidationState } from './state-schema'
import { orchestratorNode } from './nodes/orchestrator'
import { marketResearchNode } from './nodes/market-research'
import { competitionNode } from './nodes/competition'
import { techStackNode } from './nodes/tech-stack'
import { riskAssessmentNode } from './nodes/risk-assessment'
import { roadmapNode } from './nodes/roadmap'
import { synthesisNode } from './nodes/synthesis'

// Error type for state
type ValidationError = { node: string; error: string; timestamp: Date }

// Define state annotation for LangGraph v1.0+
const ValidationStateAnnotation = Annotation.Root({
  projectName: Annotation<string>({ reducer: (_, b) => b, default: () => '' }),
  description: Annotation<string>({ reducer: (_, b) => b, default: () => '' }),
  category: Annotation<string>({ reducer: (_, b) => b, default: () => '' }),
  peopleInvolved: Annotation<number>({ reducer: (_, b) => b, default: () => 0 }),
  userId: Annotation<string>({ reducer: (_, b) => b, default: () => '' }),
  validationId: Annotation<string>({ reducer: (_, b) => b, default: () => '' }),
  progress: Annotation<number>({ reducer: (_, b) => b, default: () => 0 }),
  currentStage: Annotation<string>({ reducer: (_, b) => b, default: () => 'initializing' }),
  marketData: Annotation<ValidationState['marketData']>({ reducer: (_, b) => b, default: () => undefined }),
  competitorData: Annotation<ValidationState['competitorData']>({ reducer: (_, b) => b, default: () => undefined }),
  techStackData: Annotation<ValidationState['techStackData']>({ reducer: (_, b) => b, default: () => undefined }),
  riskData: Annotation<ValidationState['riskData']>({ reducer: (_, b) => b, default: () => undefined }),
  roadmapData: Annotation<ValidationState['roadmapData']>({ reducer: (_, b) => b, default: () => undefined }),
  finalReport: Annotation<ValidationState['finalReport']>({ reducer: (_, b) => b, default: () => undefined }),
  researchQueries: Annotation<string[]>({ reducer: (_, b) => b, default: () => [] }),
  scrapingStrategy: Annotation<ValidationState['scrapingStrategy']>({ reducer: (_, b) => b, default: () => undefined }),
  overallScore: Annotation<number>({ reducer: (_, b) => b, default: () => 0 }),
  errors: Annotation<ValidationError[]>({ reducer: (a, b) => [...a, ...b], default: () => [] }),
})

export function createValidationGraph() {
  const workflow = new StateGraph(ValidationStateAnnotation)
    // Add nodes
    .addNode('orchestrator', orchestratorNode)
    .addNode('market_research', marketResearchNode)
    .addNode('competition', competitionNode)
    .addNode('tech_stack', techStackNode)
    .addNode('risk_assessment', riskAssessmentNode)
    .addNode('roadmap', roadmapNode)
    .addNode('synthesis', synthesisNode)
    // Define execution flow
    .addEdge(START, 'orchestrator')
    .addEdge('orchestrator', 'market_research')
    .addEdge('market_research', 'competition')
    .addEdge('competition', 'tech_stack')
    .addEdge('tech_stack', 'risk_assessment')
    .addEdge('risk_assessment', 'roadmap')
    .addEdge('roadmap', 'synthesis')
    .addEdge('synthesis', END)

  return workflow.compile()
}

// Progress callback type
export type ProgressCallback = (progress: number, stage: string) => Promise<void>

// Helper to run the workflow with a timeout and progress tracking
export async function runValidationWorkflow(
  initialState: ValidationState,
  timeoutMs: number = 600000, // 10 minutes default
  onProgress?: ProgressCallback
): Promise<ValidationState> {
  const graph = createValidationGraph()

  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error('Validation workflow timeout')), timeoutMs)
  })

  try {
    // Stream the workflow to track progress
    let finalState: ValidationState = initialState

    const streamPromise = (async () => {
      const stream = await graph.stream(initialState)

      for await (const output of stream) {
        // Get the latest state from the output
        const nodeOutputs = Object.values(output)
        if (nodeOutputs.length > 0) {
          const latestState = nodeOutputs[0] as ValidationState
          finalState = { ...finalState, ...latestState }

          // Call progress callback if provided
          if (onProgress && latestState.progress !== undefined && latestState.currentStage) {
            await onProgress(latestState.progress, latestState.currentStage)
          }
        }
      }

      return finalState
    })()

    const result = await Promise.race([
      streamPromise,
      timeoutPromise,
    ])

    return result
  } catch (error) {
    console.error('Workflow execution error:', error)
    throw error
  }
}
