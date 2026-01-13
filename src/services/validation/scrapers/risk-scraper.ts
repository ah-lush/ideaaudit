import { searchAndScrape, scrapeUrls, type ScrapedContent } from './utils/playwright-client'
import { batchScrapeWithCache } from './utils/cache'

export interface RiskScraperInput {
  category: string
  projectName: string
  description: string
}

export interface RiskScrapedData {
  failureStories: ScrapedContent[]
  industryRisks: ScrapedContent[]
  regulatoryData: ScrapedContent[]
  communityInsights: ScrapedContent[]
}

// Target sources for risk research
const RISK_SOURCES = {
  failures: [
    'failory.com',
    'cbinsights.com',
    'autopsy.io',
  ],
  industry: [
    'hbr.org',
    'mckinsey.com',
    'deloitte.com',
    'pwc.com',
  ],
  regulatory: [
    'law.com',
    'jdsupra.com',
    'lexology.com',
  ],
  community: [
    'reddit.com/r/startups',
    'reddit.com/r/entrepreneur',
    'indiehackers.com',
    'news.ycombinator.com',
  ],
}

/**
 * Generate search queries for risk research
 */
function generateRiskQueries(input: RiskScraperInput): {
  failureQueries: string[]
  industryRiskQueries: string[]
  regulatoryQueries: string[]
  communityQueries: string[]
} {
  const { category, projectName, description } = input

  // Determine specific risk areas based on category
  const riskAreas = determineRiskAreas(category)

  return {
    failureQueries: [
      `${category} startup failures`,
      `why ${category} startups fail`,
      `${category} company shutdown post-mortem`,
      `failed ${category} startups lessons`,
    ],
    industryRiskQueries: [
      `${category} industry risks 2024`,
      `${category} market challenges`,
      `${category} business risks`,
      ...riskAreas.map((area) => `${area} risks ${category}`),
    ],
    regulatoryQueries: [
      `${category} regulations compliance`,
      `${category} legal requirements`,
      `${category} regulatory challenges`,
    ],
    communityQueries: [
      `${category} startup mistakes to avoid`,
      `${category} lessons learned`,
      `${category} startup advice`,
    ],
  }
}

/**
 * Determine specific risk areas based on category
 */
function determineRiskAreas(category: string): string[] {
  const categoryRisks: Record<string, string[]> = {
    'FinTech': ['regulatory', 'security', 'compliance', 'fraud'],
    'HealthTech': ['HIPAA', 'FDA', 'privacy', 'liability'],
    'EdTech': ['COPPA', 'student data', 'accessibility'],
    'E-commerce': ['fraud', 'supply chain', 'returns', 'payment'],
    'SaaS - B2B': ['churn', 'enterprise sales', 'integration'],
    'SaaS - B2C': ['user acquisition', 'retention', 'monetization'],
    'AI & Machine Learning': ['bias', 'explainability', 'data privacy', 'regulation'],
    'Blockchain & Web3': ['regulatory', 'security', 'adoption', 'scalability'],
    'Mobile Apps': ['app store rejection', 'retention', 'monetization'],
    'Cybersecurity': ['threat landscape', 'compliance', 'talent'],
  }

  return categoryRisks[category] || ['market', 'technology', 'operational', 'financial']
}

/**
 * Build site-specific search query
 */
function buildSiteQuery(query: string, sites: string[]): string {
  const siteFilter = sites.map((s) => `site:${s}`).join(' OR ')
  return `${query} (${siteFilter})`
}

/**
 * Scrape risk data
 */
export async function scrapeRiskData(
  input: RiskScraperInput
): Promise<RiskScrapedData> {
  const queries = generateRiskQueries(input)

  // Scrape in parallel
  const [failureStories, industryRisks, regulatoryData, communityInsights] =
    await Promise.all([
      // Failure stories
      scrapeFailureStories(queries.failureQueries),
      // Industry risks
      scrapeIndustryRisks(queries.industryRiskQueries),
      // Regulatory data
      scrapeRegulatoryData(queries.regulatoryQueries, input.category),
      // Community insights
      scrapeCommunityInsights(queries.communityQueries),
    ])

  return {
    failureStories,
    industryRisks,
    regulatoryData,
    communityInsights,
  }
}

/**
 * Scrape failure stories
 */
async function scrapeFailureStories(queries: string[]): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    const siteQuery = buildSiteQuery(query, RISK_SOURCES.failures)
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
 * Scrape industry risks
 */
async function scrapeIndustryRisks(queries: string[]): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    const siteQuery = buildSiteQuery(query, RISK_SOURCES.industry)
    const scraped = await searchAndScrape(siteQuery, {
      maxResults: 3,
      maxConcurrency: 2,
      timeout: 20000,
    })
    results.push(...scraped)
  }

  return results.slice(0, 4)
}

/**
 * Scrape regulatory data
 */
async function scrapeRegulatoryData(
  queries: string[],
  category: string
): Promise<ScrapedContent[]> {
  // Only scrape regulatory data for regulated industries
  const regulatedCategories = [
    'FinTech',
    'HealthTech',
    'InsurTech',
    'EdTech',
    'LegalTech',
    'Biotech & Life Sciences',
  ]

  if (!regulatedCategories.includes(category)) {
    // Return general business compliance info
    const scraped = await searchAndScrape('startup legal compliance checklist', {
      maxResults: 2,
      timeout: 15000,
    })
    return scraped
  }

  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    const siteQuery = buildSiteQuery(query, RISK_SOURCES.regulatory)
    const scraped = await searchAndScrape(siteQuery, {
      maxResults: 2,
      maxConcurrency: 2,
      timeout: 20000,
    })
    results.push(...scraped)
  }

  return results.slice(0, 3)
}

/**
 * Scrape community insights
 */
async function scrapeCommunityInsights(
  queries: string[]
): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    // Search Reddit and Indie Hackers
    const scraped = await searchAndScrape(
      `${query} (site:reddit.com OR site:indiehackers.com)`,
      {
        maxResults: 3,
        maxConcurrency: 2,
        timeout: 20000,
      }
    )
    results.push(...scraped)
  }

  return results.slice(0, 4)
}

/**
 * Quick risk scan - lighter version
 */
export async function quickRiskScan(
  input: RiskScraperInput
): Promise<ScrapedContent[]> {
  const query = `${input.category} startup risks challenges 2024`
  return searchAndScrape(query, {
    maxResults: 6,
    maxConcurrency: 3,
    timeout: 15000,
  })
}

/**
 * Scrape specific risk URLs
 */
export async function scrapeRiskUrls(urls: string[]): Promise<ScrapedContent[]> {
  return batchScrapeWithCache(
    urls,
    (urlsToScrape) => scrapeUrls(urlsToScrape, { maxConcurrency: 3 }),
    'risk'
  )
}

/**
 * Scrape CB Insights failure analysis
 */
export async function scrapeCBInsightsFailures(
  category: string
): Promise<ScrapedContent[]> {
  const query = `${category} startup failure reasons site:cbinsights.com`
  return searchAndScrape(query, {
    maxResults: 3,
    timeout: 20000,
  })
}

/**
 * Scrape Failory post-mortems
 */
export async function scrapeFailoryPostMortems(
  category: string
): Promise<ScrapedContent[]> {
  const query = `${category} startup failure site:failory.com`
  return searchAndScrape(query, {
    maxResults: 5,
    timeout: 20000,
  })
}

/**
 * Scrape startup advice from YC and similar sources
 */
export async function scrapeStartupAdvice(
  category: string
): Promise<ScrapedContent[]> {
  const query = `${category} startup advice lessons (site:ycombinator.com OR site:paulgraham.com OR site:a16z.com)`
  return searchAndScrape(query, {
    maxResults: 4,
    timeout: 20000,
  })
}
