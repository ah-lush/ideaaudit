import { searchAndScrape, scrapeUrl, scrapeUrls, type ScrapedContent } from './utils/playwright-client'
import { batchScrapeWithCache, scrapeWithCache } from './utils/cache'

export interface CompetitionScraperInput {
  category: string
  projectName: string
  description: string
}

export interface CompetitorScrapedData {
  name: string
  url: string
  content: ScrapedContent | null
  productHuntData?: ScrapedContent | null
  g2Data?: ScrapedContent | null
}

export interface CompetitionScrapedData {
  competitors: CompetitorScrapedData[]
  marketplaceListings: ScrapedContent[]
  alternativesData: ScrapedContent[]
}

// Target sources for competition research
const COMPETITION_SOURCES = {
  discovery: [
    'producthunt.com',
    'g2.com',
    'capterra.com',
    'alternativeto.net',
    'getapp.com',
  ],
  reviews: [
    'g2.com',
    'capterra.com',
    'trustradius.com',
    'softwareadvice.com',
  ],
  funding: [
    'crunchbase.com',
    'pitchbook.com',
    'tracxn.com',
  ],
}

/**
 * Generate search queries for competitor discovery
 */
function generateCompetitionQueries(input: CompetitionScraperInput): {
  discoveryQueries: string[]
  alternativeQueries: string[]
  reviewQueries: string[]
} {
  const { category, projectName, description } = input

  // Extract product type from description
  const productType = extractProductType(description)

  return {
    discoveryQueries: [
      `best ${category} software 2024`,
      `top ${category} tools`,
      `${productType} solutions`,
      `${category} startups`,
    ],
    alternativeQueries: [
      `${category} alternatives`,
      `${productType} competitors`,
      `similar to ${productType}`,
    ],
    reviewQueries: [
      `${category} software reviews`,
      `${category} comparison`,
      `${category} vs`,
    ],
  }
}

/**
 * Extract product type from description
 */
function extractProductType(description: string): string {
  // Common product type patterns
  const patterns = [
    /(?:a|an)\s+(\w+\s+\w+)\s+(?:platform|tool|software|app|solution)/i,
    /(\w+\s+\w+)\s+(?:for|that)/i,
  ]

  for (const pattern of patterns) {
    const match = description.match(pattern)
    if (match) {
      return match[1]
    }
  }

  // Fallback - first few significant words
  return description.split(/\s+/).slice(0, 3).join(' ')
}

/**
 * Build site-specific search query
 */
function buildSiteQuery(query: string, sites: string[]): string {
  const siteFilter = sites.map((s) => `site:${s}`).join(' OR ')
  return `${query} (${siteFilter})`
}

/**
 * Scrape competition data
 */
export async function scrapeCompetitionData(
  input: CompetitionScraperInput
): Promise<CompetitionScrapedData> {
  const queries = generateCompetitionQueries(input)

  // Scrape in parallel
  const [marketplaceListings, alternativesData, competitorNames] = await Promise.all([
    // Marketplace listings (ProductHunt, G2, etc.)
    scrapeMarketplaceListings(queries.discoveryQueries, input.category),
    // Alternatives data
    scrapeAlternatives(queries.alternativeQueries),
    // Extract competitor names from initial scrape
    discoverCompetitorNames(queries.discoveryQueries, input.category),
  ])

  // Scrape individual competitor sites
  const competitors = await scrapeCompetitorSites(competitorNames)

  return {
    competitors,
    marketplaceListings,
    alternativesData,
  }
}

/**
 * Scrape marketplace listings
 */
async function scrapeMarketplaceListings(
  queries: string[],
  category: string
): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    const siteQuery = buildSiteQuery(query, COMPETITION_SOURCES.discovery)
    const scraped = await searchAndScrape(siteQuery, {
      maxResults: 3,
      maxConcurrency: 2,
      timeout: 20000,
    })
    results.push(...scraped)
  }

  return results.slice(0, 6)
}

/**
 * Scrape alternatives data
 */
async function scrapeAlternatives(queries: string[]): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    // Focus on alternativeto.net
    const scraped = await searchAndScrape(`${query} site:alternativeto.net`, {
      maxResults: 2,
      timeout: 15000,
    })
    results.push(...scraped)
  }

  return results.slice(0, 4)
}

/**
 * Discover competitor names from search results
 */
async function discoverCompetitorNames(
  queries: string[],
  category: string
): Promise<{ name: string; url: string }[]> {
  const competitors: { name: string; url: string }[] = []

  // Search for competitors
  const query = `${category} software companies startups`
  const scraped = await searchAndScrape(query, {
    maxResults: 10,
    maxConcurrency: 3,
    timeout: 20000,
  })

  // Extract company names and URLs from scraped content
  for (const content of scraped) {
    // Skip marketplace/review sites - we want actual company sites
    const isMarketplace = COMPETITION_SOURCES.discovery.some((s) =>
      content.url.includes(s)
    )
    const isReviewSite = COMPETITION_SOURCES.reviews.some((s) =>
      content.url.includes(s)
    )

    if (!isMarketplace && !isReviewSite) {
      // Extract company name from title or URL
      const name = extractCompanyName(content.title, content.url)
      if (name && !competitors.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
        competitors.push({
          name,
          url: content.url,
        })
      }
    }
  }

  return competitors.slice(0, 6) // Max 6 competitors
}

/**
 * Extract company name from title or URL
 */
function extractCompanyName(title: string, url: string): string {
  // Try to extract from title first
  const titleMatch = title.match(/^([\w\s]+?)(?:\s*[-|:]|\s+(?:Home|Welcome|About))/i)
  if (titleMatch) {
    return titleMatch[1].trim()
  }

  // Extract from URL
  const urlMatch = url.match(/(?:https?:\/\/)?(?:www\.)?([^.\/]+)/i)
  if (urlMatch) {
    return urlMatch[1].charAt(0).toUpperCase() + urlMatch[1].slice(1)
  }

  return title.split(/[-|]/)[0].trim()
}

/**
 * Scrape individual competitor websites
 */
async function scrapeCompetitorSites(
  competitors: { name: string; url: string }[]
): Promise<CompetitorScrapedData[]> {
  const results: CompetitorScrapedData[] = []

  for (const competitor of competitors) {
    const [mainContent, productHuntData, g2Data] = await Promise.all([
      // Main website
      scrapeWithCache(
        competitor.url,
        () => scrapeUrl(competitor.url, { scrollToBottom: true }),
        'competitor'
      ),
      // ProductHunt page
      scrapeCompetitorProductHunt(competitor.name),
      // G2 reviews
      scrapeCompetitorG2(competitor.name),
    ])

    results.push({
      name: competitor.name,
      url: competitor.url,
      content: mainContent,
      productHuntData,
      g2Data,
    })
  }

  return results
}

/**
 * Scrape competitor's ProductHunt page
 */
async function scrapeCompetitorProductHunt(
  name: string
): Promise<ScrapedContent | null> {
  const query = `${name} site:producthunt.com`
  const scraped = await searchAndScrape(query, { maxResults: 1 })
  return scraped[0] || null
}

/**
 * Scrape competitor's G2 reviews
 */
async function scrapeCompetitorG2(name: string): Promise<ScrapedContent | null> {
  const query = `${name} reviews site:g2.com`
  const scraped = await searchAndScrape(query, { maxResults: 1 })
  return scraped[0] || null
}

/**
 * Quick competition scan - lighter version
 */
export async function quickCompetitionScan(
  input: CompetitionScraperInput
): Promise<ScrapedContent[]> {
  const query = `${input.category} competitors alternatives software 2024`
  return searchAndScrape(query, {
    maxResults: 8,
    maxConcurrency: 4,
    timeout: 15000,
  })
}

/**
 * Scrape specific competitor URLs
 */
export async function scrapeCompetitorUrls(
  urls: string[]
): Promise<ScrapedContent[]> {
  return batchScrapeWithCache(
    urls,
    (urlsToScrape) => scrapeUrls(urlsToScrape, { maxConcurrency: 3 }),
    'competitor'
  )
}
