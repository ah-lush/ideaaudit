import { inngest } from '../client'
import { db } from '@/db'
import { validationJobs, userSubscriptions, insights } from '@/db/schema'
import { eq, and, lt } from 'drizzle-orm'
import { runValidationWorkflow } from '@/services/validation/graph'
import { createInitialState } from '@/services/validation/state-schema'

export const validateStartupIdea = inngest.createFunction(
  {
    id: 'validate-startup-idea',
    retries: 2,
    concurrency: { limit: 5 },
  },
  { event: 'validation/requested' },
  async ({ event, step, logger }) => {
    const { jobId, userId, projectName, idea, industry, team } = event.data

    // Step 1: Check subscription limits
    await step.run('check-limits', async () => {
      // Get or create user subscription
      let subscription = await db.query.userSubscriptions.findFirst({
        where: eq(userSubscriptions.userId, userId),
      })

      const now = new Date()
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
      const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)

      if (!subscription) {
        // Create free tier subscription with period dates
        const [newSub] = await db
          .insert(userSubscriptions)
          .values({
            userId,
            tier: 'free',
            validationsThisMonth: 0,
            validationsLimit: 3,
            currentPeriodStart: monthStart,
            currentPeriodEnd: monthEnd,
          })
          .returning()
        subscription = newSub
      }

      // Reset counter if new month (check if currentPeriodEnd exists and has passed)
      const shouldReset = subscription.currentPeriodEnd
        ? subscription.currentPeriodEnd < now
        : subscription.createdAt < monthStart // Fallback for old records

      if (shouldReset) {
        await db
          .update(userSubscriptions)
          .set({
            validationsThisMonth: 0,
            currentPeriodStart: monthStart,
            currentPeriodEnd: monthEnd,
            updatedAt: now,
          })
          .where(eq(userSubscriptions.id, subscription.id))
        subscription.validationsThisMonth = 0
      }

      // Check limit (negative means unlimited for pro)
      if (subscription.validationsLimit >= 0 && subscription.validationsThisMonth >= subscription.validationsLimit) {
        throw new Error(`Monthly validation limit reached (${subscription.validationsLimit}/${subscription.validationsLimit})`)
      }

      // Increment usage
      await db
        .update(userSubscriptions)
        .set({
          validationsThisMonth: subscription.validationsThisMonth + 1,
          updatedAt: new Date(),
        })
        .where(eq(userSubscriptions.id, subscription.id))
    })

    // Step 2: Start the job
    await step.run('start-job', async () => {
      await db
        .update(validationJobs)
        .set({
          status: 'processing',
          startedAt: new Date(),
          progress: 5,
          currentStep: 'initializing',
        })
        .where(eq(validationJobs.id, jobId))
    })

    // Step 3: Run the validation workflow with progress tracking
    const result = await step.run('run-workflow', async () => {
      const initialState = createInitialState({
        projectName,
        description: idea,
        category: industry,
        peopleInvolved: parseInt(team) || 1,
        userId,
        validationId: jobId,
      })

      // Progress callback to update DB and emit events
      const onProgress = async (progress: number, stage: string) => {
        try {
          // Update database
          await db
            .update(validationJobs)
            .set({
              progress,
              currentStep: stage,
              updatedAt: new Date(),
            })
            .where(eq(validationJobs.id, jobId))

          // Emit progress event for real-time updates
          await inngest.send({
            name: 'validation/progress',
            data: { jobId, progress, currentStep: stage }
          })
        } catch (error) {
          console.error('Failed to update progress:', error)
        }
      }

      const workflowResult = await runValidationWorkflow(
        initialState,
        600000, // 10 min timeout
        onProgress
      )

      return workflowResult
    })

    // Step 4: Save results to validation job
    await step.run('save-results', async () => {
      const hasErrors = result.errors.length > 0
      const hasFatalError = result.errors.some(e => e.node === 'synthesis' || e.node === 'market_research')

      await db
        .update(validationJobs)
        .set({
          status: hasFatalError ? 'failed' : 'completed',
          progress: hasFatalError ? result.progress : 100,
          reportData: result.finalReport ? JSON.stringify(result.finalReport) : null,
          errorMessage: hasErrors ? result.errors.map(e => `${e.node}: ${e.error}`).join('; ') : null,
          completedAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(validationJobs.id, jobId))
    })

    // Step 5: Create insight record (only if successful)
    const hasFatalError = result.errors.some(e => e.node === 'synthesis' || e.node === 'market_research')

    let insightId: string | null = null

    if (!hasFatalError && result.finalReport) {
      insightId = await step.run('create-insight', async () => {
        const [insight] = await db
          .insert(insights)
          .values({
            userId,
            validationJobId: jobId,
            projectName,
            idea,
            industry,
            team,
            reportData: JSON.stringify(result.finalReport),
            overallScore: result.overallScore || 75,
            status: 'completed',
          })
          .returning()

        return insight.id
      })
    }

    return {
      jobId,
      insightId,
      status: hasFatalError ? 'failed' : 'completed',
      errors: result.errors.length > 0 ? result.errors : undefined
    }
  }
)

// Cleanup function to remove old jobs
export const cleanupOldJobs = inngest.createFunction(
  {
    id: 'cleanup-old-validation-jobs',
    retries: 1,
  },
  { event: 'system/cron' },
  async ({ step }) => {
    await step.run('delete-old-jobs', async () => {
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

      // Delete completed jobs older than 30 days
      await db
        .delete(validationJobs)
        .where(
          and(
            eq(validationJobs.status, 'completed'),
            lt(validationJobs.completedAt!, thirtyDaysAgo)
          )
        )
    })
  }
)
