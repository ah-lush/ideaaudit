import { createFileRoute } from '@tanstack/react-router'
import { eq } from 'drizzle-orm'
import { db } from '@/db'
import { validationJobs } from '@/db/schema'

async function handler({ request, params }: { request: Request; params: { jobId: string } }) {
  const jobId = params.jobId

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder()

      const sendEvent = (data: any) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`))
      }

      // Send initial connection message
      sendEvent({ type: 'connected', jobId })

      const intervalId = setInterval(async () => {
        try {
          const jobs = await db
            .select()
            .from(validationJobs)
            .where(eq(validationJobs.id, jobId))
            .limit(1)

          const job = jobs[0]

          if (job) {
            sendEvent({
              type: 'progress',
              progress: job.progress,
              status: job.status,
              currentStep: job.currentStep,
            })

            // Close stream if job is complete
            if (job.status === 'completed' || job.status === 'failed' || job.status === 'cancelled') {
              clearInterval(intervalId)
              sendEvent({
                type: 'complete',
                status: job.status,
                progress: 100,
              })
              controller.close()
            }
          } else {
            // Job not found
            clearInterval(intervalId)
            sendEvent({ type: 'error', error: 'Job not found' })
            controller.close()
          }
        } catch (error) {
          clearInterval(intervalId)
          sendEvent({ type: 'error', error: 'Failed to fetch progress' })
          controller.close()
        }
      }, 2000) // Poll every 2 seconds

      // Cleanup on connection close
      request.signal.addEventListener('abort', () => {
        clearInterval(intervalId)
        controller.close()
      })

      // Timeout after 10 minutes
      setTimeout(() => {
        clearInterval(intervalId)
        sendEvent({ type: 'timeout' })
        controller.close()
      }, 600000)
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no', // Disable nginx buffering
    },
  })
}

export const Route = createFileRoute('/api/validation-progress/$jobId')({
  server: {
    handlers: {
      GET: handler,
    },
  },
})
