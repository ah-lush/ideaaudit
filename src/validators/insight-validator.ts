import { z } from 'zod'

export const createInsightSchema = z.object({
  projectName: z.string().min(3, 'Project name must be at least 3 characters'),
  idea: z.string().min(100, 'Please describe your idea in at least 2-3 lines (100 characters min)'),
  industry: z.string().min(1, 'Please select an industry'),
  team: z.string().min(1, 'Please specify your team size'),
})

export type CreateInsightInput = z.infer<typeof createInsightSchema>
