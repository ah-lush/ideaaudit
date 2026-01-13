import { searchAndScrape, scrapeUrls, type ScrapedContent } from './utils/playwright-client'
import { batchScrapeWithCache } from './utils/cache'

export interface TechScraperInput {
  category: string
  projectName: string
  description: string
  teamSize: number
}

export interface TechScrapedData {
  stackShareData: ScrapedContent[]
  githubAwesomeLists: ScrapedContent[]
  techArticles: ScrapedContent[]
  builtWithData: ScrapedContent[]
}

// Target sources for tech stack research
const TECH_SOURCES = {
  stackShare: ['stackshare.io'],
  github: ['github.com'],
  articles: [
    'dev.to',
    'medium.com',
    'blog.logrocket.com',
    'thoughtworks.com',
    'infoq.com',
  ],
  builtWith: ['builtwith.com', 'wappalyzer.com'],
}

/**
 * Generate search queries for tech stack research
 */
function generateTechQueries(input: TechScraperInput): {
  stackQueries: string[]
  githubQueries: string[]
  articleQueries: string[]
  builtWithQueries: string[]
} {
  const { category, projectName, description, teamSize } = input

  // Determine tech focus based on category
  const techFocus = determineTechFocus(category)
  const scaleHint = teamSize <= 3 ? 'startup' : teamSize <= 10 ? 'small team' : 'enterprise'

  return {
    stackQueries: [
      `${category} tech stack`,
      `${techFocus} stack 2024`,
      `best ${category} technology stack`,
    ],
    githubQueries: [
      `awesome ${techFocus}`,
      `${category} boilerplate`,
      `${techFocus} starter template`,
    ],
    articleQueries: [
      `${category} tech stack guide 2024`,
      `how to build ${techFocus}`,
      `${category} architecture best practices`,
      `${scaleHint} ${techFocus} stack`,
    ],
    builtWithQueries: [
      `${category} technology trends`,
      `what tech stack for ${techFocus}`,
    ],
  }
}

/**
 * Determine tech focus based on category
 */
function determineTechFocus(category: string): string {
  const categoryMappings: Record<string, string> = {
    'SaaS - B2B': 'b2b saas',
    'SaaS - B2C': 'b2c saas',
    'Developer Tools': 'developer tools',
    'AI & Machine Learning': 'machine learning',
    'Blockchain & Web3': 'web3 blockchain',
    'Mobile Apps': 'mobile app',
    'E-commerce': 'ecommerce',
    'FinTech': 'fintech',
    'HealthTech': 'healthtech',
    'EdTech': 'edtech',
    'Gaming': 'game development',
    'AR/VR': 'ar vr',
    'IoT & Smart Devices': 'iot',
  }

  return categoryMappings[category] || category.toLowerCase()
}

/**
 * Build site-specific search query
 */
function buildSiteQuery(query: string, sites: string[]): string {
  const siteFilter = sites.map((s) => `site:${s}`).join(' OR ')
  return `${query} (${siteFilter})`
}

/**
 * Scrape tech stack data
 */
export async function scrapeTechStackData(
  input: TechScraperInput
): Promise<TechScrapedData> {
  const queries = generateTechQueries(input)

  // Scrape in parallel
  const [stackShareData, githubAwesomeLists, techArticles, builtWithData] =
    await Promise.all([
      // StackShare data
      scrapeStackShare(queries.stackQueries),
      // GitHub awesome lists
      scrapeGitHubAwesome(queries.githubQueries),
      // Tech articles
      scrapeTechArticles(queries.articleQueries),
      // BuiltWith data
      scrapeBuiltWith(queries.builtWithQueries),
    ])

  return {
    stackShareData,
    githubAwesomeLists,
    techArticles,
    builtWithData,
  }
}

/**
 * Scrape StackShare data
 */
async function scrapeStackShare(queries: string[]): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    const siteQuery = buildSiteQuery(query, TECH_SOURCES.stackShare)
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
 * Scrape GitHub awesome lists
 */
async function scrapeGitHubAwesome(queries: string[]): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    // Search GitHub specifically for awesome lists
    const scraped = await searchAndScrape(`${query} site:github.com`, {
      maxResults: 3,
      maxConcurrency: 2,
      timeout: 20000,
      extractSelectors: {
        readme: '.markdown-body',
      },
    })
    results.push(...scraped)
  }

  return results.slice(0, 4)
}

/**
 * Scrape tech articles
 */
async function scrapeTechArticles(queries: string[]): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 2)) {
    const siteQuery = buildSiteQuery(query, TECH_SOURCES.articles)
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
 * Scrape BuiltWith data
 */
async function scrapeBuiltWith(queries: string[]): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []

  for (const query of queries.slice(0, 1)) {
    const siteQuery = buildSiteQuery(query, TECH_SOURCES.builtWith)
    const scraped = await searchAndScrape(siteQuery, {
      maxResults: 2,
      timeout: 15000,
    })
    results.push(...scraped)
  }

  return results.slice(0, 2)
}

/**
 * Quick tech stack scan - lighter version
 */
export async function quickTechScan(
  input: TechScraperInput
): Promise<ScrapedContent[]> {
  const techFocus = determineTechFocus(input.category)
  const query = `${techFocus} tech stack best practices 2024`
  return searchAndScrape(query, {
    maxResults: 6,
    maxConcurrency: 3,
    timeout: 15000,
  })
}

/**
 * Scrape specific tech URLs
 */
export async function scrapeTechUrls(urls: string[]): Promise<ScrapedContent[]> {
  return batchScrapeWithCache(
    urls,
    (urlsToScrape) => scrapeUrls(urlsToScrape, { maxConcurrency: 3 }),
    'tech'
  )
}

/**
 * Scrape tech stack of a specific company/product
 */
export async function scrapeCompanyTechStack(
  companyName: string
): Promise<ScrapedContent | null> {
  const query = `${companyName} tech stack site:stackshare.io`
  const scraped = await searchAndScrape(query, { maxResults: 1 })
  return scraped[0] || null
}

/**
 * Scrape popular tech stack combinations
 */
export async function scrapePopularStacks(
  category: string
): Promise<ScrapedContent[]> {
  const query = `popular ${category} tech stack companies using`
  return searchAndScrape(query, {
    maxResults: 5,
    maxConcurrency: 3,
    timeout: 15000,
  })
}
