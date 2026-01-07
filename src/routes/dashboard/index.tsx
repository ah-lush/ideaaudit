import { AdminDashboardHome } from '@/components/dashboard/admin/AdminDashboardHome'
import { UserDashboardHome } from '@/components/dashboard/user/UserDashboardHome'
import { useUserRole } from '@/hooks/use-user-role'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/')({
  component: DashboardIndex,
})

function DashboardIndex() {
  const role = useUserRole()

  if (role === 'admin') {
    return <AdminDashboardHome />
  }

  return <UserDashboardHome />
}
