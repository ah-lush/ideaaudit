import { db } from '@/db'
import { users } from '@/db/schema'
import { verifyAccessToken } from '@/lib/auth'
import type { AuthUser } from '@/types/auth'
import type { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch'
import { eq } from 'drizzle-orm'

export async function createContext(opts: FetchCreateContextFnOptions) {
  // Try to get token from Authorization header first
  const authHeader = opts.req.headers.get('authorization') || ''
  let accessToken: string | null = null

  if (authHeader.startsWith('Bearer ')) {
    accessToken = authHeader.substring(7)
  }

  // Fallback to cookies if no Authorization header
  if (!accessToken) {
    const cookieHeader = opts.req.headers.get('cookie') || ''
    const cookies = Object.fromEntries(
      cookieHeader.split('; ').map((c) => {
        const [key, ...v] = c.split('=')
        return [key, v.join('=')]
      }),
    )
    accessToken = cookies.access_token
  }

  let user: AuthUser | null = null

  if (accessToken) {
    try {
      const payload = await verifyAccessToken(accessToken)
      if (payload) {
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
      console.error('Error verifying access token:', error)
    }
  }

  return {
    user,
    req: opts.req,
  }
}

export type Context = Awaited<ReturnType<typeof createContext>>
