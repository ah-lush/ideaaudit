import type { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch'
import type { AuthUser } from '@/types/auth'
import { verifyAccessToken } from '@/lib/auth'
import { db } from '@/db'
import { users } from '@/db/schema'
import { eq } from 'drizzle-orm'

/**
 * Create tRPC context with auth user from httpOnly cookies
 */
export async function createContext(opts: FetchCreateContextFnOptions) {
  // Extract tokens from cookies
  const cookieHeader = opts.req.headers.get('cookie') || ''
  const cookies = Object.fromEntries(
    cookieHeader.split('; ').map((c) => {
      const [key, ...v] = c.split('=')
      return [key, v.join('=')]
    })
  )

  const accessToken = cookies.access_token
  let user: AuthUser | null = null

  // Verify access token and get user
  if (accessToken) {
    try {
      const payload = await verifyAccessToken(accessToken)
      if (payload) {
        // Fetch user from database
        const userData = await db
          .select({
            id: users.id,
            name: users.name,
            email: users.email,
            role: users.role,
            avatar: users.avatar,
          })
          .from(users)
          .where(eq(users.id, payload.userId))
          .limit(1)

        if (userData.length > 0) {
          user = userData[0] as AuthUser
        }
      }
    } catch (error) {
      // Invalid token, user remains null
      console.error('Error verifying access token:', error)
    }
  }

  return {
    user,
    req: opts.req,
    res: opts.res,
  }
}

export type Context = Awaited<ReturnType<typeof createContext>>
