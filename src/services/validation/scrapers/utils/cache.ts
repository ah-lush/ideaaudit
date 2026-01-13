import { db } from '@/db'
import { scrapedDataCache } from '@/db/schema'
import { eq, and, gt, lt } from 'drizzle-orm'
import type { ScrapedContent } from './playwright-client'

// Cache duration in days
const CACHE_DURATION_DAYS = 7

/**
 * Get cached content for a URL
 */
export async function getCachedContent(url: string): Promise<ScrapedContent | null> {
  try {
    const cached = await db
      .select()
      .from(scrapedDataCache)
      .where(
        and(
          eq(scrapedDataCache.url, url),
          gt(scrapedDataCache.expiresAt, new Date())
        )
      )
      .limit(1)

    if (cached.length > 0) {
      const item = cached[0]
      return {
        url: item.url,
        title: (item.metadata as any)?.title || '',
        content: item.content,
        metadata: {
          description: (item.metadata as any)?.description,
          keywords: (item.metadata as any)?.keywords,
          author: (item.metadata as any)?.author,
        },
        scrapedAt: item.scrapedAt,
      }
    }

    return null
  } catch (error) {
    console.error('Cache lookup failed:', error)
    return null
  }
}

/**
 * Cache scraped content
 */
export async function cacheContent(
  content: ScrapedContent,
  category?: string
): Promise<void> {
  try {
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + CACHE_DURATION_DAYS)

    // Upsert - insert or update on conflict
    await db
      .insert(scrapedDataCache)
      .values({
        url: content.url,
        content: content.content,
        metadata: {
          title: content.title,
          description: content.metadata.description,
          keywords: content.metadata.keywords,
          author: content.metadata.author,
        },
        category,
        scrapedAt: content.scrapedAt,
        expiresAt,
      })
      .onConflictDoUpdate({
        target: scrapedDataCache.url,
        set: {
          content: content.content,
          metadata: {
            title: content.title,
            description: content.metadata.description,
            keywords: content.metadata.keywords,
            author: content.metadata.author,
          },
          category,
          scrapedAt: content.scrapedAt,
          expiresAt,
        },
      })
  } catch (error) {
    console.error('Cache write failed:', error)
  }
}

/**
 * Get cached content for a category
 */
export async function getCachedByCategory(
  category: string,
  limit: number = 10
): Promise<ScrapedContent[]> {
  try {
    const cached = await db
      .select()
      .from(scrapedDataCache)
      .where(
        and(
          eq(scrapedDataCache.category, category),
          gt(scrapedDataCache.expiresAt, new Date())
        )
      )
      .limit(limit)

    return cached.map((item) => ({
      url: item.url,
      title: (item.metadata as any)?.title || '',
      content: item.content,
      metadata: {
        description: (item.metadata as any)?.description,
        keywords: (item.metadata as any)?.keywords,
        author: (item.metadata as any)?.author,
      },
      scrapedAt: item.scrapedAt,
    }))
  } catch (error) {
    console.error('Cache category lookup failed:', error)
    return []
  }
}

/**
 * Clear expired cache entries
 */
export async function clearExpiredCache(): Promise<number> {
  try {
    const result = await db
      .delete(scrapedDataCache)
      .where(lt(scrapedDataCache.expiresAt, new Date()))
      .returning({ id: scrapedDataCache.id })

    return result.length
  } catch (error) {
    console.error('Cache cleanup failed:', error)
    return 0
  }
}

/**
 * Scrape with cache - checks cache first, then scrapes if needed
 */
export async function scrapeWithCache(
  url: string,
  scraper: () => Promise<ScrapedContent | null>,
  category?: string
): Promise<ScrapedContent | null> {
  // Check cache first
  const cached = await getCachedContent(url)
  if (cached) {
    return cached
  }

  // Scrape fresh content
  const content = await scraper()
  if (content) {
    // Cache the result
    await cacheContent(content, category)
  }

  return content
}

/**
 * Batch scrape with cache
 */
export async function batchScrapeWithCache(
  urls: string[],
  scraper: (urls: string[]) => Promise<ScrapedContent[]>,
  category?: string
): Promise<ScrapedContent[]> {
  const results: ScrapedContent[] = []
  const urlsToScrape: string[] = []

  // Check cache for each URL
  for (const url of urls) {
    const cached = await getCachedContent(url)
    if (cached) {
      results.push(cached)
    } else {
      urlsToScrape.push(url)
    }
  }

  // Scrape uncached URLs
  if (urlsToScrape.length > 0) {
    const scraped = await scraper(urlsToScrape)

    // Cache and add results
    for (const content of scraped) {
      await cacheContent(content, category)
      results.push(content)
    }
  }

  return results
}
