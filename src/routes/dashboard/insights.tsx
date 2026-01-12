import { AdminInsightsTable } from '@/components/dashboard/admin/AdminInsightsTable'
import { UserInsightsTable } from '@/components/dashboard/user/UserInsightsTable'
import { useAuthStore } from '@/stores/auth.store'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/insights')({
  component: DashboardInsightsPage,
})

function DashboardInsightsPage() {
  const { user } = useAuthStore()
  const role = user?.role || 'user'

  if (role === 'admin') {
    return <AdminInsightsTable />
  }

  return <UserInsightsTable />
}
