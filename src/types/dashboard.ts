export interface DashboardStats {
  totalInsights: number
  completedInsights: number
  inProgressInsights: number
  pendingInsights: number
  totalUsers?: number // admin only
  activeUsers?: number // admin only
}

export interface StatCardData {
  title: string
  value: string | number
  trend?: {
    value: number
    isPositive: boolean
  }
}
