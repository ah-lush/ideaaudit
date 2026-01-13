import type { ValidationState } from '../state-schema'
import { updateProgress, addError, PROGRESS_STAGES } from '../state-schema'
import { generateRoadmapWithLLM } from '../llm/roadmap'

export async function roadmapNode(
  state: ValidationState
): Promise<Partial<ValidationState>> {
  try {
    const { category, description, projectName, marketData, techStackData, peopleInvolved } = state

    // Step 1: Generate development roadmap
    const roadmap = await generateRoadmapWithLLM({
      category,
      description,
      projectName,
      teamSize: peopleInvolved,
      marketContext: marketData,
      techContext: techStackData,
    })

    return updateProgress(state, 'roadmap', {
      roadmapData: {
        phases: roadmap.phases || [],
      },
    })
  } catch (error) {
    return addError(state, 'roadmap', error instanceof Error ? error.message : 'Roadmap generation failed')
  }
}
