import { z } from 'zod'

export const updateProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email().optional(), // Read-only for now
  avatar: z.any().optional(), // File upload
})

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
