import { searchAndScrape, scrapeUrls, type ScrapedContent } from './utils/playwright-client'
import { batchScrapeWithCache } from './utils/cache'

export interface MarketScraperInput {
  category: string
  projectName: string
  description: string
}

export interface MarketScrapedData {
  industryReports: ScrapedContent[]
  trendArticles: ScrapedContent[]
  marketSizeData: ScrapedContent[]
}

// Target sources for market research
const MARKET_RESEARCH_SOURCES = {
  industryReports: [
    'statista.com',
    'grandviewresearch.com',
    'marketsandmarkets.com',
    'mordorintelligence.com',
    'ibisworld.com',
  ],
  trends: [
    'techcrunch.com',
    'venturebeat.com',
    'cbinsights.com',
    'hbr.org',
    'mckinsey.com',
  ],
  marketSize: [
    'statista.com',
    'globenewswire.com',
    'prnewswire.com',
    'businesswire.com',
  ],
}

/**
 * Generate search queries for market research
 */
function generateMarketQueries(input: MarketScraperInput): {
  industryQueries: string[]
  trendQueries: string[]
  sizeQueries: string[]
} {
  const { category, projectName, description } = input

  // Extract key terms from description
  const keyTerms = extractKeyTerms(description)

  return {
    industryQueries: [
      `${category} market report 2024`,
      `${category} industry analysis`,
      `${category} market overview`,
      `${keyTerms[0] || category} market research`,
    ],
    trendQueries: [
      `${category} trends 2024`,
      `${category} future outlook`,
      `${category} emerging technologies`,
      `${category} industry forecast`,
    ],
    sizeQueries: [
      `${category} market size`,
      `${category} market value`,
      `${category} TAM SAM SOM`,
      `${category} market growth rate CAGR`,
    ],
  }
}

/**
 * Extract key terms from description
 */
function extractKeyTerms(description: string): string[] {
  // Simple extraction - can be enhanced with NLP
  const words = description
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 4)

  // Get unique words, prioritize longer ones
  const unique = [...new Set(words)]
  return unique.sort((a, b) => b.length - a.length).slice(0, 5)
}

/**
 * Build site-specific search queries
 */
function buildSiteQuery(query: string, sites: string[]): string {
  const siteFilter = sites.map((s) => `site:${s}`).join(' OR ')
  return `${query} (${siteFilter})`
}

/**
 * Scrape market research data
 */
export async function scrapeMarketData(
  input: MarketScraperInput
): Promise<MarketScrapedData> {
  const queries = generateMarketQueries(input)

  // Scrape in parallel with caching
  const [industryReports, trendArticles, marketSizeData] = await Promise.all([
    // Industry reports
    scrapeMarketIndustryReports(queries.industryQueries),
    // Trend articles
    scrapeMarketTrends(queries.trendQueries),
    // Market size data
    scrapeMarketSize(queries.sizeQueries),
  ])

  return {
    industryReports,
    trendArticles,
    marketSizeData,
  }
}

/**
 * Scrape industry reports
 */
async function scrapeMarketIndustryReports(
  queries: string[]
): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    // Limit to first 2 queries
    const siteQuery = buildSiteQuery(query, MARKET_RESEARCH_SOURCES.industryReports)
    const scraped = await searchAndScrape(siteQuery, {
      maxResults: 3,
      maxConcurrency: 2,
      timeout: 20000,
    })
    results.push(...scraped)
  }

  return results.slice(0, 5) // Max 5 reports
}

/**
 * Scrape market trends
 */
async function scrapeMarketTrends(queries: string[]): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    const siteQuery = buildSiteQuery(query, MARKET_RESEARCH_SOURCES.trends)
    const scraped = await searchAndScrape(siteQuery, {
      maxResults: 3,
      maxConcurrency: 2,
      timeout: 20000,
    })
    results.push(...scraped)
  }

  return results.slice(0, 5)
}

/**
 * Scrape market size data
 */
async function scrapeMarketSize(queries: string[]): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    const siteQuery = buildSiteQuery(query, MARKET_RESEARCH_SOURCES.marketSize)
    const scraped = await searchAndScrape(siteQuery, {
      maxResults: 3,
      maxConcurrency: 2,
      timeout: 20000,
    })
    results.push(...scraped)
  }

  return results.slice(0, 5)
}

/**
 * Quick market scrape - lighter version for faster results
 */
export async function quickMarketScrape(
  input: MarketScraperInput
): Promise<ScrapedContent[]> {
  const query = `${input.category} market analysis overview 2024`
  return searchAndScrape(query, {
    maxResults: 5,
    maxConcurrency: 3,
    timeout: 15000,
  })
}

/**
 * Scrape specific market research URLs
 */
export async function scrapeMarketUrls(urls: string[]): Promise<ScrapedContent[]> {
  return batchScrapeWithCache(
    urls,
    (urlsToScrape) => scrapeUrls(urlsToScrape, { maxConcurrency: 3 }),
    'market'
  )
}
