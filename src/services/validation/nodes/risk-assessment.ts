import type { ValidationState } from '../state-schema'
import { updateProgress, addError } from '../state-schema'
import { analyzeRisksWithLLM } from '../llm/risk-assessment'
import { scrapeRiskData, quickRiskScan } from '../scrapers/risk-scraper'

export async function riskAssessmentNode(
  state: ValidationState
): Promise<Partial<ValidationState>> {
  try {
    const { category, description, projectName, marketData, competitorData } = state

    // Step 1: Scrape risk data from web sources
    let scrapedData
    try {
      scrapedData = await scrapeRiskData({
        category,
        projectName,
        description,
      })
    } catch (scrapeError) {
      console.warn('Full risk scrape failed, falling back to quick scan:', scrapeError)
      const quickData = await quickRiskScan({ category, projectName, description })
      scrapedData = {
        failureStories: quickData,
        industryRisks: [],
        regulatoryData: [],
        communityInsights: [],
      }
    }

    // Step 2: Combine scraped content for LLM analysis
    const scrapedContent = [
      ...scrapedData.failureStories,
      ...scrapedData.industryRisks,
      ...scrapedData.regulatoryData,
      ...scrapedData.communityInsights,
    ].map((item) => `Source: ${item.title} (${item.url})\n${item.content}`).join('\n\n---\n\n')

    // Step 3: Analyze risks using LLM with scraped data
    const riskAnalysis = await analyzeRisksWithLLM({
      category,
      description,
      projectName,
      marketContext: marketData,
      competitorContext: competitorData,
      scrapedContent: scrapedContent || undefined,
    })

    return updateProgress(state, 'risk_assessment', {
      riskData: {
        risks: riskAnalysis.risks || [],
      },
    })
  } catch (error) {
    return addError(state, 'risk_assessment', error instanceof Error ? error.message : 'Risk assessment failed')
  }
}
