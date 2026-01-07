import { AdminInsightsTable } from '@/components/dashboard/admin/AdminInsightsTable'
import { UserInsightsTable } from '@/components/dashboard/user/UserInsightsTable'
import { useUserRole } from '@/hooks/use-user-role'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/insights')({
  component: DashboardInsightsPage,
})

function DashboardInsightsPage() {
  const role = useUserRole()

  if (role === 'admin') {
    return <AdminInsightsTable />
  }

  return <UserInsightsTable />
}
