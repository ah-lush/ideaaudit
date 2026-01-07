import { useState, useEffect } from 'react'
import type { UserRole, AuthUser } from '@/types/auth'

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    const auth = localStorage.getItem('isAuthenticated')
    const role = localStorage.getItem('userRole') as UserRole

    if (auth === 'true') {
      setIsAuthenticated(true)
      setUser({
        id: '1',
        email: 'user@ideaaudit.com',
        name: 'Demo User',
        role: role || 'user',
      })
    }
  }, [])

  const login = (role: UserRole) => {
    localStorage.setItem('isAuthenticated', 'true')
    localStorage.setItem('userRole', role)
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userRole')
    setIsAuthenticated(false)
    setUser(null)
  }

  return { isAuthenticated, user, login, logout }
}
