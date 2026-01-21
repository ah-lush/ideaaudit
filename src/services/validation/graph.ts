import { Annotation, END, START, StateGraph } from '@langchain/langgraph'
import { competitionNode } from './nodes/competition'
import { marketResearchNode } from './nodes/market-research'
import { orchestratorNode } from './nodes/orchestrator'
import { riskAssessmentNode } from './nodes/risk-assessment'
import { roadmapNode } from './nodes/roadmap'
import { synthesisNode } from './nodes/synthesis'
import { techStackNode } from './nodes/tech-stack'
import type { ValidationState } from './state-schema'

type ValidationError = { node: string; error: string; timestamp: Date }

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
    .addNode('orchestrator', orchestratorNode)
    .addNode('market_research', marketResearchNode)
    .addNode('competition', competitionNode)
    .addNode('tech_stack', techStackNode)
    .addNode('risk_assessment', riskAssessmentNode)
    .addNode('roadmap', roadmapNode)
    .addNode('synthesis', synthesisNode)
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

export type ProgressCallback = (progress: number, stage: string) => Promise<void>

export async function runValidationWorkflow(
  initialState: ValidationState,
  timeoutMs: number = 600000,
  onProgress?: ProgressCallback,
): Promise<ValidationState> {
  const graph = createValidationGraph()

  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error('Validation workflow timeout')), timeoutMs)
  })

  try {
    let finalState: ValidationState = initialState

    const streamPromise = (async () => {
      const stream = await graph.stream(initialState)

      for await (const output of stream) {
        const nodeOutputs = Object.values(output)
        if (nodeOutputs.length > 0) {
          const latestState = nodeOutputs[0] as ValidationState
          finalState = { ...finalState, ...latestState }

          if (onProgress && latestState.progress !== undefined && latestState.currentStage) {
            await onProgress(latestState.progress, latestState.currentStage)
          }
        }
      }

      return finalState
    })()

    const result = await Promise.race([streamPromise, timeoutPromise])

    return result
  } catch (error) {
    console.error('Workflow execution error:', error)
    throw error
  }
}
