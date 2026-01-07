export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'admin'
  plan: 'free' | 'pro'
  insightsCount: number
  status: 'active' | 'inactive'
  verified: boolean
  createdAt: Date
}

export interface UserProfile {
  name: string
  email: string
  avatar?: string
  company?: string
  title?: string
}
