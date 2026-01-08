import { authService } from '@/services/auth.service'
import { z } from 'zod'
import { createTRPCRouter, protectedProcedure, publicProcedure } from '../init'

export const authRouter = createTRPCRouter({
  signup: publicProcedure
    .input(
      z.object({
        name: z.string().min(2).max(50),
        email: z.string().email(),
        password: z.string().min(8),
      }),
    )
    .mutation(async ({ input }) => {
      return authService.signup(input)
    }),

  verifyEmail: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        otp: z.string().length(6),
      }),
    )
    .mutation(async ({ input }) => {
      return authService.verifyEmail(input)
    }),

  resendOTP: publicProcedure.input(z.object({ email: z.string().email() })).mutation(async ({ input }) => {
    return authService.resendOTP(input.email)
  }),

  login: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      return authService.login(input, (key, value, options) => {
        ctx.res.headers.append('set-cookie', `${key}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; ${options}`)
      })
    }),

  logout: publicProcedure.mutation(async ({ ctx }) => {
    const cookieHeader = ctx.req.headers.get('cookie') || ''
    const cookies: Record<string, string> = {}
    cookieHeader.split('; ').forEach((c) => {
      const [key, ...v] = c.split('=')
      if (key) cookies[key] = v.join('=')
    })

    return authService.logout(cookies.refresh_token, (key, value, options) => {
      ctx.res.headers.append('set-cookie', `${key}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; ${options}`)
    })
  }),

  me: protectedProcedure.query(({ ctx }) => {
    return ctx.user
  }),

  updateProfile: protectedProcedure
    .input(
      z.object({
        name: z.string().min(2).max(50).optional(),
        avatar: z.string().url().optional(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      return authService.updateProfile(ctx.user.id, input)
    }),

  changePassword: protectedProcedure
    .input(
      z.object({
        currentPassword: z.string().min(1),
        newPassword: z.string().min(8),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      return authService.changePassword(ctx.user.id, input.currentPassword, input.newPassword)
    }),

  forgotPassword: publicProcedure.input(z.object({ email: z.string().email() })).mutation(async ({ input }) => {
    return authService.forgotPassword(input.email)
  }),

  resetPassword: publicProcedure
    .input(
      z.object({
        token: z.string().min(1),
        password: z.string().min(8),
      }),
    )
    .mutation(async ({ input }) => {
      return authService.resetPassword(input.token, input.password)
    }),
})
