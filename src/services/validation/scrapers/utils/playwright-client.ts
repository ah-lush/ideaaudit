import type { Browser, Page, BrowserContext } from 'playwright'

// Check if we're running on Vercel (serverless) - Playwright can't run there
const isServerless = process.env.VERCEL === '1' || process.env.AWS_LAMBDA_FUNCTION_NAME

// Singleton browser instance for reuse
let browserInstance: Browser | null = null
let playwrightAvailable: boolean | null = null

/**
 * Check if Playwright is available (has browser binaries installed)
 * Exported so scrapers can check before attempting to scrape
 */
export async function isPlaywrightAvailable(): Promise<boolean> {
  if (isServerless) return false
  if (playwrightAvailable !== null) return playwrightAvailable

  try {
    const { chromium } = await import('playwright')
    // Try to get executable path - this will throw if not installed
    const executablePath = chromium.executablePath()
    const fs = await import('fs')
    playwrightAvailable = fs.existsSync(executablePath)
    return playwrightAvailable
  } catch {
    playwrightAvailable = false
    return false
  }
}

export interface ScrapedContent {
  url: string
  title: string
  content: string
  metadata: {
    description?: string
    keywords?: string[]
    author?: string
  }
  scrapedAt: Date
}

export interface ScrapeOptions {
  waitForSelector?: string
  timeout?: number
  extractSelectors?: Record<string, string>
  scrollToBottom?: boolean
  waitForNetwork?: boolean
}

/**
 * Get or create browser instance
 * Returns null if Playwright is not available (serverless environment)
 */
async function getBrowser(): Promise<Browser | null> {
  // Check if Playwright is available
  if (!(await isPlaywrightAvailable())) {
    return null
  }

  if (!browserInstance || !browserInstance.isConnected()) {
    const { chromium } = await import('playwright')
    browserInstance = await chromium.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu',
        '--window-size=1920x1080',
      ],
    })
  }
  return browserInstance
}

/**
 * Create a new browser context with stealth settings
 */
async function createContext(browser: Browser): Promise<BrowserContext> {
  return browser.newContext({
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    viewport: { width: 1920, height: 1080 },
    locale: 'en-US',
    timezoneId: 'America/New_York',
    extraHTTPHeaders: {
      'Accept-Language': 'en-US,en;q=0.9',
    },
  })
}

/**
 * Extract content from a page
 */
async function extractContent(
  page: Page,
  options?: ScrapeOptions
): Promise<{ title: string; content: string; metadata: ScrapedContent['metadata'] }> {
  // Wait for selector if specified
  if (options?.waitForSelector) {
    await page.waitForSelector(options.waitForSelector, {
      timeout: options?.timeout || 10000,
    }).catch(() => {/* ignore timeout */})
  }

  // Scroll to bottom to load lazy content
  if (options?.scrollToBottom) {
    await autoScroll(page)
  }

  // Wait for network idle if requested
  if (options?.waitForNetwork) {
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {/* ignore */})
  }

  // Extract custom selectors if provided
  let customContent: Record<string, string> = {}
  if (options?.extractSelectors) {
    for (const [key, selector] of Object.entries(options.extractSelectors)) {
      const element = await page.$(selector)
      if (element) {
        customContent[key] = await element.textContent() || ''
      }
    }
  }

  // Extract main content
  const result = await page.evaluate(() => {
    // Get title
    const title =
      document.querySelector('h1')?.textContent ||
      document.querySelector('title')?.textContent ||
      ''

    // Get meta description
    const description =
      document
        .querySelector('meta[name="description"]')
        ?.getAttribute('content') || ''

    // Get meta keywords
    const keywords =
      document
        .querySelector('meta[name="keywords"]')
        ?.getAttribute('content')
        ?.split(',')
        .map((k) => k.trim()) || []

    // Get author
    const author =
      document.querySelector('meta[name="author"]')?.getAttribute('content') ||
      ''

    // Get main content - try common content selectors
    const contentSelectors = [
      'article',
      'main',
      '[role="main"]',
      '.content',
      '.post-content',
      '.article-content',
      '.entry-content',
      '#content',
      '.main-content',
    ]

    let content = ''
    for (const selector of contentSelectors) {
      const element = document.querySelector(selector)
      if (element) {
        content = element.textContent || ''
        break
      }
    }

    // Fallback to body if no content found
    if (!content) {
      // Remove scripts, styles, nav, footer, etc.
      const body = document.body.cloneNode(true) as HTMLElement
      const removeSelectors = [
        'script',
        'style',
        'nav',
        'footer',
        'header',
        'aside',
        '.sidebar',
        '.comments',
        '.advertisement',
        '.ad',
        '[role="navigation"]',
        '[role="banner"]',
        '[role="complementary"]',
      ]
      removeSelectors.forEach((sel) => {
        body.querySelectorAll(sel).forEach((el) => el.remove())
      })
      content = body.textContent || ''
    }

    // Clean up whitespace
    content = content.replace(/\s+/g, ' ').trim()

    return {
      title: title.trim(),
      content,
      metadata: {
        description,
        keywords,
        author,
      },
    }
  })

  // Merge custom content
  if (Object.keys(customContent).length > 0) {
    result.content += '\n\n' + Object.entries(customContent)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n')
  }

  return result
}

/**
 * Auto-scroll page to load lazy content
 */
async function autoScroll(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await new Promise<void>((resolve) => {
      let totalHeight = 0
      const distance = 100
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight
        window.scrollBy(0, distance)
        totalHeight += distance

        if (totalHeight >= scrollHeight) {
          clearInterval(timer)
          resolve()
        }
      }, 100)

      // Timeout after 5 seconds
      setTimeout(() => {
        clearInterval(timer)
        resolve()
      }, 5000)
    })
  })
}

/**
 * Scrape a single URL
 * Returns null if Playwright is not available (serverless) or scraping fails
 */
export async function scrapeUrl(
  url: string,
  options?: ScrapeOptions
): Promise<ScrapedContent | null> {
  const browser = await getBrowser()
  if (!browser) {
    console.log(`[Scraper] Playwright not available, skipping scrape for: ${url}`)
    return null
  }

  const context = await createContext(browser)
  const page = await context.newPage()

  try {
    // Block unnecessary resources to speed up scraping
    await page.route('**/*', (route) => {
      const resourceType = route.request().resourceType()
      if (['image', 'font', 'media'].includes(resourceType)) {
        route.abort()
      } else {
        route.continue()
      }
    })

    // Navigate to URL
    await page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: options?.timeout || 30000,
    })

    // Extract content
    const { title, content, metadata } = await extractContent(page, options)

    // Truncate content if too long (max 10000 chars)
    const truncatedContent =
      content.length > 10000 ? content.slice(0, 10000) + '...' : content

    return {
      url,
      title,
      content: truncatedContent,
      metadata,
      scrapedAt: new Date(),
    }
  } catch (error) {
    console.error(`Failed to scrape ${url}:`, error)
    return null
  } finally {
    await page.close()
    await context.close()
  }
}

/**
 * Scrape multiple URLs in parallel
 */
export async function scrapeUrls(
  urls: string[],
  options?: ScrapeOptions & { maxConcurrency?: number }
): Promise<ScrapedContent[]> {
  const maxConcurrency = options?.maxConcurrency || 3
  const results: ScrapedContent[] = []

  // Process URLs in batches
  for (let i = 0; i < urls.length; i += maxConcurrency) {
    const batch = urls.slice(i, i + maxConcurrency)
    const batchResults = await Promise.all(
      batch.map((url) => scrapeUrl(url, options))
    )
    results.push(...batchResults.filter((r): r is ScrapedContent => r !== null))
  }

  return results
}

/**
 * Perform Google search and return result URLs
 * Returns empty array if Playwright is not available (serverless)
 */
export async function googleSearch(
  query: string,
  options?: { maxResults?: number; timeout?: number }
): Promise<string[]> {
  const browser = await getBrowser()
  if (!browser) {
    console.log(`[Scraper] Playwright not available, skipping Google search for: ${query}`)
    return []
  }

  const context = await createContext(browser)
  const page = await context.newPage()

  try {
    const encodedQuery = encodeURIComponent(query)
    const searchUrl = `https://www.google.com/search?q=${encodedQuery}`

    await page.goto(searchUrl, {
      waitUntil: 'domcontentloaded',
      timeout: options?.timeout || 30000,
    })

    // Wait for results
    await page.waitForSelector('#search', { timeout: 10000 }).catch(() => {/* ignore */})

    // Extract result URLs
    const urls = await page.evaluate((maxResults: number) => {
      const links: string[] = []
      const resultElements = document.querySelectorAll('#search a[href^="http"]')

      resultElements.forEach((el) => {
        if (links.length >= maxResults) return
        const href = el.getAttribute('href')
        if (href && !href.includes('google.com') && !href.includes('youtube.com')) {
          links.push(href)
        }
      })

      return links
    }, options?.maxResults || 10)

    return urls
  } catch (error) {
    console.error('Google search failed:', error)
    return []
  } finally {
    await page.close()
    await context.close()
  }
}

/**
 * Search and scrape - performs Google search and scrapes top results
 */
export async function searchAndScrape(
  query: string,
  options?: {
    maxResults?: number
    maxConcurrency?: number
    timeout?: number
    extractSelectors?: Record<string, string>
  }
): Promise<ScrapedContent[]> {
  const urls = await googleSearch(query, {
    maxResults: options?.maxResults || 5,
    timeout: options?.timeout,
  })

  if (urls.length === 0) {
    return []
  }

  return scrapeUrls(urls, {
    maxConcurrency: options?.maxConcurrency || 3,
    timeout: options?.timeout,
    extractSelectors: options?.extractSelectors,
  })
}

/**
 * Close browser instance (call on shutdown)
 */
export async function closeBrowser(): Promise<void> {
  if (browserInstance) {
    await browserInstance.close()
    browserInstance = null
  }
}
