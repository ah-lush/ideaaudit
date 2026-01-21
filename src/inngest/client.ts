import { Inngest } from 'inngest'

const isDev = process.env.NODE_ENV === 'development'

export const inngest = new Inngest({
  id: 'ideaaudit',
  name: 'IdeaAudit',
  eventKey: isDev ? 'local-dev-key' : process.env.INNGEST_EVENT_KEY,
  isDev,
})
