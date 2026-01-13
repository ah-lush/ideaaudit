import { createFileRoute } from '@tanstack/react-router'
import { serve } from 'inngest/remix'
import { inngest } from '@/inngest/client'
import { validateStartupIdea, cleanupOldJobs } from '@/inngest/functions/validation.function'

const isDev = process.env.NODE_ENV === 'development'

// Create the Inngest serve handler for Remix/TanStack Start
const inngestHandler = serve({
  client: inngest,
  functions: [validateStartupIdea, cleanupOldJobs],
  // In development, signing key is not required
  // In production, this secures communication with Inngest Cloud
  ...(isDev ? {} : { signingKey: process.env.INNGEST_SIGNING_KEY }),
})

// Handler for TanStack Start
async function handler({ request }: { request: Request }): Promise<Response> {
  return inngestHandler({ request })
}

export const Route = createFileRoute('/api/inngest')({
  server: {
    handlers: {
      GET: handler,
      POST: handler,
      PUT: handler,
    },
  },
})
