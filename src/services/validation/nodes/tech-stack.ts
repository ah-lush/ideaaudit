import type { ValidationState } from '../state-schema'
import { updateProgress, addError } from '../state-schema'
import { analyzeTechStackWithLLM } from '../llm/tech-stack'
import { scrapeTechStackData, quickTechScan } from '../scrapers/tech-scraper'

export async function techStackNode(
  state: ValidationState
): Promise<Partial<ValidationState>> {
  try {
    const { category, description, competitorData, peopleInvolved } = state

    // Step 1: Scrape tech stack data from web sources
    let scrapedData
    try {
      scrapedData = await scrapeTechStackData({
        category,
        projectName: state.projectName,
        description,
        teamSize: peopleInvolved,
      })
    } catch (scrapeError) {
      console.warn('Full tech stack scrape failed, falling back to quick scan:', scrapeError)
      const quickData = await quickTechScan({
        category,
        projectName: state.projectName,
        description,
        teamSize: peopleInvolved,
      })
      scrapedData = {
        stackShareData: quickData,
        githubAwesomeLists: [],
        techArticles: [],
        builtWithData: [],
      }
    }

    // Step 2: Combine scraped content for LLM analysis
    const scrapedContent = [
      ...scrapedData.stackShareData,
      ...scrapedData.githubAwesomeLists,
      ...scrapedData.techArticles,
      ...scrapedData.builtWithData,
    ].map((item) => `Source: ${item.title} (${item.url})\n${item.content}`).join('\n\n---\n\n')

    // Step 3: Analyze requirements and recommend tech stack with scraped data
    const techRecommendations = await analyzeTechStackWithLLM({
      category,
      description,
      competitorContext: competitorData,
      teamSize: peopleInvolved,
      scrapedContent: scrapedContent || undefined,
    })

    return updateProgress(state, 'tech_stack', {
      techStackData: {
        similarProjects: techRecommendations.similarProjects || [],
        recommendations: techRecommendations.recommendations || [],
      },
    })
  } catch (error) {
    return addError(state, 'tech_stack', error instanceof Error ? error.message : 'Tech stack analysis failed')
  }
}
