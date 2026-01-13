import { z } from 'zod'

import { createTRPCRouter, publicProcedure } from './init'
import { authRouter } from './routers/auth.router'
import { validationRouter } from './routers/validation.router'
import { insightsRouter } from './routers/insights.router'

import type { TRPCRouterRecord } from '@trpc/server'

const todos = [
  { id: 1, name: 'Get groceries' },
  { id: 2, name: 'Buy a new phone' },
  { id: 3, name: 'Finish the project' },
]

const todosRouter = {
  list: publicProcedure.query(() => todos),
  add: publicProcedure
    .input(z.object({ name: z.string() }))
    .mutation(({ input }) => {
      const newTodo = { id: todos.length + 1, name: input.name }
      todos.push(newTodo)
      return newTodo
    }),
} satisfies TRPCRouterRecord

export const trpcRouter = createTRPCRouter({
  auth: authRouter,
  todos: todosRouter,
  validation: validationRouter,
  insights: insightsRouter,
})
export type TRPCRouter = typeof trpcRouter
