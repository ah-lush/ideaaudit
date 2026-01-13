import { z } from 'zod'
import { eq, and, desc } from 'drizzle-orm'
import { createTRPCRouter, protectedProcedure } from '../init'
import { db } from '@/db'
import { validationJobs, userSubscriptions } from '@/db/schema'
import { inngest } from '@/inngest/client'

export const validationRouter = createTRPCRouter({
  /**
   * Create a new validation job
   */
  create: protectedProcedure
    .input(
      z.object({
        projectName: z.string().min(2).max(100),
        idea: z.string().min(10).max(5000),
        industry: z.string(),
        team: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Check subscription limits
      const subscription = await db.query.userSubscriptions.findFirst({
        where: eq(userSubscriptions.userId, ctx.user.id),
      })

      // Create free tier if doesn't exist
      if (!subscription) {
        await db.insert(userSubscriptions).values({
          userId: ctx.user.id,
          tier: 'free',
          validationsThisMonth: 0,
          validationsLimit: 3,
        })
      } else if (subscription.validationsLimit >= 0 && subscription.validationsThisMonth >= subscription.validationsLimit) {
        throw new Error(`Monthly validation limit reached. Upgrade to Pro for unlimited validations.`)
      }

      // Create validation job
      const [job] = await db
        .insert(validationJobs)
        .values({
          userId: ctx.user.id,
          status: 'pending',
          progress: 0,
          projectName: input.projectName,
          idea: input.idea,
          industry: input.industry,
          team: input.team,
        })
        .returning()

      // Send event to Inngest
      await inngest.send({
        name: 'validation/requested',
        data: {
          jobId: job.id,
          userId: ctx.user.id,
          projectName: input.projectName,
          idea: input.idea,
          industry: input.industry,
          team: input.team,
        },
      })

      return job
    }),

  /**
   * Get a validation job by ID
   */
  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const job = await db.query.validationJobs.findFirst({
        where: and(
          eq(validationJobs.id, input.id),
          eq(validationJobs.userId, ctx.user.id)
        ),
      })

      if (!job) {
        throw new Error('Validation job not found')
      }

      return job
    }),

  /**
   * Get all validation jobs for the current user
   */
  getAll: protectedProcedure
    .input(
      z.object({
        status: z.enum(['pending', 'processing', 'completed', 'failed', 'cancelled']).optional(),
        limit: z.number().min(1).max(100).default(20),
        offset: z.number().min(0).default(0),
      })
    )
    .query(async ({ input, ctx }) => {
      const where = input.status
        ? and(eq(validationJobs.userId, ctx.user.id), eq(validationJobs.status, input.status))
        : eq(validationJobs.userId, ctx.user.id)

      const jobs = await db.query.validationJobs.findMany({
        where,
        orderBy: [desc(validationJobs.createdAt)],
        limit: input.limit,
        offset: input.offset,
      })

      return jobs
    }),

  /**
   * Cancel a validation job
   */
  cancel: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const job = await db.query.validationJobs.findFirst({
        where: and(
          eq(validationJobs.id, input.id),
          eq(validationJobs.userId, ctx.user.id)
        ),
      })

      if (!job) {
        throw new Error('Validation job not found')
      }

      if (job.status === 'completed' || job.status === 'failed') {
        throw new Error('Cannot cancel a completed or failed job')
      }

      await db
        .update(validationJobs)
        .set({
          status: 'cancelled',
          progress: 0,
          updatedAt: new Date(),
        })
        .where(eq(validationJobs.id, input.id))

      return { success: true }
    }),

  /**
   * Get user's subscription info
   */
  getSubscription: protectedProcedure.query(async ({ ctx }) => {
    let subscription = await db.query.userSubscriptions.findFirst({
      where: eq(userSubscriptions.userId, ctx.user.id),
    })

    if (!subscription) {
      const [newSub] = await db
        .insert(userSubscriptions)
        .values({
          userId: ctx.user.id,
          tier: 'free',
          validationsThisMonth: 0,
          validationsLimit: 3,
        })
        .returning()
      subscription = newSub
    }

    return subscription
  }),

  /**
   * Check if user can create a validation
   */
  canCreate: protectedProcedure.query(async ({ ctx }) => {
    const subscription = await db.query.userSubscriptions.findFirst({
      where: eq(userSubscriptions.userId, ctx.user.id),
    })

    if (!subscription) {
      return { canCreate: true, remaining: 3, limit: 3, tier: 'free' }
    }

    const remaining = subscription.validationsLimit < 0
      ? -1 // Unlimited
      : Math.max(0, subscription.validationsLimit - subscription.validationsThisMonth)

    return {
      canCreate: remaining !== 0,
      remaining,
      limit: subscription.validationsLimit,
      tier: subscription.tier,
    }
  }),
})
