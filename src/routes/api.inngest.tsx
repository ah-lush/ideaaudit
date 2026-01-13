import { createFileRoute } from '@tanstack/react-router'
import { serve } from 'inngest/remix'
import { config } from 'dotenv'
import { inngest } from '@/inngest/client'
import { validateStartupIdea, cleanupOldJobs } from '@/inngest/functions/validation.function'

// Load environment variables from .env file
config()

// Create the Inngest serve handler for Remix/TanStack Start
const inngestHandler = serve({
  client: inngest,
  functions: [validateStartupIdea, cleanupOldJobs],
  signingKey: process.env.INNGEST_SIGNING_KEY,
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
