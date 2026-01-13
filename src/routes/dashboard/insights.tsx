import { AdminInsightsTable } from '@/components/dashboard/admin/AdminInsightsTable'
import { DashboardTabs } from '@/components/dashboard/user/DashboardTabs'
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

  return <DashboardTabs />
}
