// Scraper utilities
export {
  scrapeUrl,
  scrapeUrls,
  googleSearch,
  searchAndScrape,
  closeBrowser,
  type ScrapedContent,
  type ScrapeOptions,
} from './utils/playwright-client'

export {
  getCachedContent,
  cacheContent,
  getCachedByCategory,
  clearExpiredCache,
  scrapeWithCache,
  batchScrapeWithCache,
} from './utils/cache'

// Domain-specific scrapers
export {
  scrapeMarketData,
  quickMarketScrape,
  scrapeMarketUrls,
  type MarketScraperInput,
  type MarketScrapedData,
} from './market-scraper'

export {
  scrapeCompetitionData,
  quickCompetitionScan,
  scrapeCompetitorUrls,
  type CompetitionScraperInput,
  type CompetitionScrapedData,
  type CompetitorScrapedData,
} from './competition-scraper'

export {
  scrapeTechStackData,
  quickTechScan,
  scrapeTechUrls,
  scrapeCompanyTechStack,
  scrapePopularStacks,
  type TechScraperInput,
  type TechScrapedData,
} from './tech-scraper'

export {
  scrapeRiskData,
  quickRiskScan,
  scrapeRiskUrls,
  scrapeCBInsightsFailures,
  scrapeFailoryPostMortems,
  scrapeStartupAdvice,
  type RiskScraperInput,
  type RiskScrapedData,
} from './risk-scraper'
