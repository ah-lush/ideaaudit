import { insightsService } from '@/services/insights.service'
import { z } from 'zod'
import { adminProcedure, createTRPCRouter, protectedProcedure } from '../init'

export const insightsRouter = createTRPCRouter({
  getById: protectedProcedure.input(z.object({ id: z.string() })).query(async ({ input, ctx }) => {
    return insightsService.getById(input.id, ctx.user.id)
  }),

  getAll: protectedProcedure
    .input(
      z.object({
        status: z.enum(['draft', 'completed', 'archived']).optional(),
        limit: z.number().min(1).max(100).default(20),
        offset: z.number().min(0).default(0),
        search: z.string().optional(),
      }),
    )
    .query(async ({ input, ctx }) => {
      return insightsService.getAll({
        userId: ctx.user.id,
        status: input.status,
        limit: input.limit,
        offset: input.offset,
        search: input.search,
      })
    }),
  delete: protectedProcedure.input(z.object({ id: z.string() })).mutation(async ({ input, ctx }) => {
    return insightsService.delete(input.id, ctx.user.id)
  }),

  updateStatus: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(['draft', 'completed', 'archived']),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      return insightsService.updateStatus({
        id: input.id,
        userId: ctx.user.id,
        status: input.status,
      })
    }),

  downloadPDF: protectedProcedure.input(z.object({ id: z.string() })).mutation(async ({ input, ctx }) => {
    return insightsService.downloadPDF(input.id, ctx.user.id)
  }),
  adminGetAll: adminProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
        userId: z.string().optional(),
      }),
    )
    .query(async ({ input }) => {
      return insightsService.adminGetAll({
        limit: input.limit,
        offset: input.offset,
        userId: input.userId,
      })
    }),

  adminGetStats: adminProcedure.query(async () => {
    return insightsService.adminGetStats()
  }),
})
