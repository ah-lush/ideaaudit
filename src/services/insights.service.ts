import { db } from '@/db'
import { insights } from '@/db/schema'
import { generatePDFReport } from '@/services/pdf.service'
import { TRPCError } from '@trpc/server'
import { and, desc, eq, sql } from 'drizzle-orm'

interface GetAllParams {
  userId: string
  status?: 'draft' | 'completed' | 'archived'
  limit: number
  offset: number
  search?: string
}

interface AdminGetAllParams {
  limit: number
  offset: number
  userId?: string
}

interface UpdateStatusParams {
  id: string
  userId: string
  status: 'draft' | 'completed' | 'archived'
}

export class InsightsService {
  /**
   * Get an insight by ID for a specific user
   */
  async getById(id: string, userId: string) {
    const insight = await db.query.insights.findFirst({
      where: and(eq(insights.id, id), eq(insights.userId, userId)),
      with: {
        validationJob: true,
      },
    })

    if (!insight) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'Insight not found',
      })
    }

    // Parse report data
    return {
      ...insight,
      report: insight.reportData ? JSON.parse(insight.reportData) : null,
    }
  }

  /**
   * Get all insights for a user with filtering and pagination
   */
  async getAll(params: GetAllParams) {
    const { userId, status, limit, offset, search } = params
    const whereConditions = [eq(insights.userId, userId)]

    if (status) {
      whereConditions.push(eq(insights.status, status))
    }

    if (search) {
      whereConditions.push(
        sql`(insights.project_name ILIKE ${`%${search}%`} OR insights.idea ILIKE ${`%${search}%`})`,
      )
    }

    const items = await db.query.insights.findMany({
      where: and(...whereConditions),
      orderBy: [desc(insights.createdAt)],
      limit,
      offset,
    })

    // Get total count for pagination
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(insights)
      .where(and(...whereConditions))

    return {
      items,
      total: count || 0,
      limit,
      offset,
    }
  }

  /**
   * Delete an insight
   */
  async delete(id: string, userId: string) {
    const insight = await db.query.insights.findFirst({
      where: and(eq(insights.id, id), eq(insights.userId, userId)),
    })

    if (!insight) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'Insight not found',
      })
    }

    await db.delete(insights).where(eq(insights.id, id))

    return { success: true }
  }

  /**
   * Update insight status
   */
  async updateStatus(params: UpdateStatusParams) {
    const { id, userId, status } = params

    const insight = await db.query.insights.findFirst({
      where: and(eq(insights.id, id), eq(insights.userId, userId)),
    })

    if (!insight) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'Insight not found',
      })
    }

    const [updated] = await db
      .update(insights)
      .set({
        status,
        updatedAt: new Date(),
      })
      .where(eq(insights.id, id))
      .returning()

    return updated
  }

  /**
   * Generate and download insight as PDF
   */
  async downloadPDF(id: string, userId: string) {
    const insight = await db.query.insights.findFirst({
      where: and(eq(insights.id, id), eq(insights.userId, userId)),
    })

    if (!insight) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'Insight not found',
      })
    }

    // Parse and validate report data
    let report = null
    try {
      if (insight.reportData) {
        report = JSON.parse(insight.reportData)
      }
    } catch (error) {
      console.error('Failed to parse report data:', error)
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Invalid report data. Please regenerate the validation.',
      })
    }

    if (!report) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'No report data available. The validation may not be complete.',
      })
    }

    // Generate PDF with error handling
    let pdfBuffer: Buffer
    try {
      pdfBuffer = await generatePDFReport({
        id: insight.id,
        projectName: insight.projectName,
        idea: insight.idea,
        industry: insight.industry,
        team: insight.team,
        overallScore: insight.overallScore || 0,
        report,
        createdAt: insight.createdAt,
        updatedAt: insight.updatedAt,
        userId: insight.userId,
      })
    } catch (error) {
      console.error('PDF generation failed:', error)
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Failed to generate PDF report. Please try again or contact support.',
      })
    }

    // Convert to base64 for transport
    const base64 = pdfBuffer.toString('base64')

    // Sanitize filename
    const safeProjectName = insight.projectName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 50) // Limit length

    const filename = `${safeProjectName}-validation-report-${new Date().toISOString().split('T')[0]}.pdf`

    return {
      data: base64,
      filename,
      contentType: 'application/pdf',
    }
  }

  /**
   * Admin: Get all insights across all users
   */
  async adminGetAll(params: AdminGetAllParams) {
    const { limit, offset, userId } = params
    const whereConditions = userId ? [eq(insights.userId, userId)] : []

    const items = await db.query.insights.findMany({
      where: and(...whereConditions),
      with: {
        user: {
          columns: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: [desc(insights.createdAt)],
      limit,
      offset,
    })

    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(insights)
      .where(and(...whereConditions))

    return {
      items,
      total: count || 0,
      limit,
      offset,
    }
  }

  /**
   * Admin: Get insights statistics
   */
  async adminGetStats() {
    const [totalInsights] = await db.select({ count: sql<number>`count(*)` }).from(insights)

    const [thisMonth] = await db
      .select({ count: sql<number>`count(*)` })
      .from(insights)
      .where(sql`date_part('month', created_at) = date_part('month', current_date)`)

    const [avgScore] = await db
      .select({ avg: sql<number>`avg(overall_score)` })
      .from(insights)
      .where(sql`overall_score is not null`)

    return {
      total: totalInsights?.count || 0,
      thisMonth: thisMonth?.count || 0,
      averageScore: Math.round(avgScore?.avg || 0),
    }
  }
}

export const insightsService = new InsightsService()
