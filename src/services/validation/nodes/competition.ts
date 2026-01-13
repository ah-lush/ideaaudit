import type { ValidationState } from '../state-schema'
import { updateProgress, addError } from '../state-schema'
import { analyzeCompetitionWithLLM } from '../llm/competition'
import { scrapeCompetitionData, quickCompetitionScan } from '../scrapers/competition-scraper'

export async function competitionNode(
  state: ValidationState
): Promise<Partial<ValidationState>> {
  try {
    const { category, description, projectName, marketData } = state

    // Step 1: Scrape competition data from web sources
    let scrapedData
    try {
      scrapedData = await scrapeCompetitionData({
        category,
        projectName,
        description,
      })
    } catch (scrapeError) {
      console.warn('Full competition scrape failed, falling back to quick scan:', scrapeError)
      const quickData = await quickCompetitionScan({ category, projectName, description })
      scrapedData = {
        competitors: [],
        marketplaceListings: quickData,
        alternativesData: [],
      }
    }

    // Step 2: Combine scraped content for LLM analysis
    const scrapedContent = [
      ...scrapedData.marketplaceListings,
      ...scrapedData.alternativesData,
      ...scrapedData.competitors.map((c) => c.content).filter(Boolean),
    ].map((item) => {
      if (!item) return ''
      return `Source: ${item.title} (${item.url})\n${item.content}`
    }).filter(Boolean).join('\n\n---\n\n')

    // Step 3: Identify and analyze competitors using LLM with scraped data
    const competitiveAnalysis = await analyzeCompetitionWithLLM({
      category,
      description,
      projectName,
      marketContext: marketData,
      scrapedContent: scrapedContent || undefined,
    })

    // Step 4: Format competitor data (merge scraped + LLM data)
    const competitors = competitiveAnalysis.competitors?.map((comp: any) => ({
      name: comp.name || 'Unknown',
      url: comp.website || '',
      description: comp.description || '',
      productDetails: comp.features || '',
    })) || []

    return updateProgress(state, 'competition', {
      competitorData: {
        competitors,
        competitiveAnalysis: [competitiveAnalysis.analysis], // Wrap in array to match schema
      },
    })
  } catch (error) {
    return addError(state, 'competition', error instanceof Error ? error.message : 'Competition analysis failed')
  }
}
