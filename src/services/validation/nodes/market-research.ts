import type { ValidationState } from '../state-schema'
import { updateProgress, addError } from '../state-schema'
import { analyzeMarketDataWithLLM } from '../llm/market-analysis'
import { scrapeMarketData, quickMarketScrape } from '../scrapers/market-scraper'

export async function marketResearchNode(
  state: ValidationState
): Promise<Partial<ValidationState>> {
  try {
    const { category, description, projectName } = state

    // Step 1: Scrape market data from web sources
    let scrapedData
    try {
      scrapedData = await scrapeMarketData({
        category,
        projectName,
        description,
      })
    } catch (scrapeError) {
      console.warn('Full market scrape failed, falling back to quick scan:', scrapeError)
      // Fallback to quick scrape if full scrape fails
      const quickData = await quickMarketScrape({ category, projectName, description })
      scrapedData = {
        industryReports: quickData,
        trendArticles: [],
        marketSizeData: [],
      }
    }

    // Step 2: Combine scraped content for LLM analysis
    const scrapedContent = [
      ...scrapedData.industryReports,
      ...scrapedData.trendArticles,
      ...scrapedData.marketSizeData,
    ].map((item) => `Source: ${item.title} (${item.url})\n${item.content}`).join('\n\n---\n\n')

    // Step 3: Analyze scraped data with LLM
    const marketAnalysis = await analyzeMarketDataWithLLM({
      category,
      description,
      projectName,
      queries: [
        `${category} market size`,
        `${category} trends`,
        `${category} growth`,
      ],
      scrapedContent: scrapedContent || undefined,
    })

    // Step 4: Extract key metrics
    const metrics = extractMarketMetrics(marketAnalysis)

    // Convert scraped data to industry reports format
    const industryReports = scrapedData.industryReports.map((item) => ({
      source: item.title,
      url: item.url,
      content: item.content,
      scrapedAt: item.scrapedAt,
    }))

    return updateProgress(state, 'market_research', {
      marketData: {
        industryReports,
        marketSize: metrics.marketSize,
        trends: metrics.trends,
        keyMarkets: metrics.keyMarkets,
      },
    })
  } catch (error) {
    return addError(state, 'market_research', error instanceof Error ? error.message : 'Market research failed')
  }
}

function extractMarketMetrics(analysis: any): {
  marketSize: {
    tam?: string
    sam?: string
    som?: string
    cagr?: string
  }
  trends: string[]
  keyMarkets: string[]
} {
  return {
    marketSize: {
      tam: analysis.marketSize?.tam,
      sam: analysis.marketSize?.sam,
      som: analysis.marketSize?.som,
      cagr: analysis.marketSize?.cagr,
    },
    trends: analysis.trends || [],
    keyMarkets: analysis.keyMarkets || [],
  }
}
