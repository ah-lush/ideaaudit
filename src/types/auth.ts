export type UserRole = 'user' | 'admin'
export type UserStatus = 'active' | 'inactive'

export interface AuthUser {
  id: string
  email: string
  name: string
  role: UserRole
  avatar: string | null
  isEmailVerified: boolean
  status: UserStatus
  createdAt: Date
  updatedAt: Date
  lastLoginAt: Date | null
}

export interface AuthState {
  isAuthenticated: boolean
  user: AuthUser | null
}
