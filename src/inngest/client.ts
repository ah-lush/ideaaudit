import { Inngest } from 'inngest'

const isDev = process.env.NODE_ENV === 'development'

export const inngest = new Inngest({
  id: 'ideaaudit',
  name: 'IdeaAudit',
  // In development, event key is optional (dev server doesn't validate)
  // In production, this is required for sending events
  eventKey: isDev ? 'local-dev-key' : process.env.INNGEST_EVENT_KEY,
  // isDev tells the SDK to connect to local dev server automatically
  isDev,
})
