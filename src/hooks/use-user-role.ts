import type { UserRole } from '@/types/auth'

export function useUserRole(): UserRole {
  if (typeof window === 'undefined') return 'user'
  const role = localStorage.getItem('userRole') as UserRole
  return role || 'user'
}
