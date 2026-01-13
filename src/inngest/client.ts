import { Inngest } from 'inngest'

export const inngest = new Inngest({
  id: 'ideaaudit',
  name: 'IdeaAudit',
  eventKey: process.env.INNGEST_EVENT_KEY,
})
