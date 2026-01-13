import type { ValidationState } from '../state-schema'
import { updateProgress, addError, PROGRESS_STAGES } from '../state-schema'

export async function orchestratorNode(
  state: ValidationState
): Promise<Partial<ValidationState>> {
  try {
    // Step 1: Analyze the idea and create research plan
    const researchQueries = generateResearchQueries(state)

    // Step 2: Determine scraping strategy
    const scrapingStrategy = determineScrapingStrategy(state.category, state.description)

    return updateProgress(state, 'orchestrator', {
      researchQueries,
      scrapingStrategy,
    })
  } catch (error) {
    return addError(state, 'orchestrator', error instanceof Error ? error.message : 'Unknown error')
  }
}

function generateResearchQueries(state: ValidationState): string[] {
  const { projectName, description, category } = state
  const queries: string[] = []

  // Market research queries
  queries.push(
    `${category} market size 2024`,
    `${category} industry trends`,
    `${category} growth rate CAGR`,
    `${category} target market demographics`
  )

  // Competition queries
  queries.push(
    `${category} competitors`,
    `${description} similar products`,
    `${category} startups 2024`,
    `alternatives to ${projectName}`
  )

  // Tech stack queries
  queries.push(
    `${category} technology stack`,
    `${category} development tools`,
    `build ${description} tech stack`,
    `${category} best practices`
  )

  // Risk queries
  queries.push(
    `${category} startup failures`,
    `${category} challenges risks`,
    `${description} potential problems`,
    `${category} market barriers`
  )

  return queries
}

function determineScrapingStrategy(category: string, description: string): {
  sources: string[]
  priority: 'high' | 'medium' | 'low'
} {
  // Determine which sources to scrape based on category
  const sources: string[] = []

  // Market research sources
  sources.push('statista', 'ibisworld', 'grandviewresearch', 'techcrunch', 'venturebeat')

  // Competition sources
  sources.push('producthunt', 'g2', 'capterra', 'alternativeto', 'crunchbase')

  // Tech sources
  sources.push('stackshare', 'github', 'builtwith', 'dev.to', 'medium')

  // Risk sources
  sources.push('failory', 'reddit', 'indiehackers', 'cbinsights')

  // Determine priority based on category complexity
  const highPriorityCategories = ['AI & Machine Learning', 'Blockchain & Web3', 'FinTech', 'HealthTech']
  const priority = highPriorityCategories.includes(category) ? 'high' : 'medium'

  return { sources, priority }
}
