import { AdminDashboardHome } from '@/components/dashboard/admin/AdminDashboardHome'
import { UserDashboardHome } from '@/components/dashboard/user/UserDashboardHome'
import { useAuthStore } from '@/stores/auth.store'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/')({
  component: DashboardIndex,
})

function DashboardIndex() {
  const { user } = useAuthStore()
  const role = user?.role || 'user'

  if (role === 'admin') {
    return <AdminDashboardHome />
  }

  return <UserDashboardHome />
}
