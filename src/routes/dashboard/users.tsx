import { AdminUsersTable } from '@/components/dashboard/admin/AdminUsersTable'
import { useAuthStore } from '@/stores/auth.store'
import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/users')({
  component: DashboardUsersPage,
})

function DashboardUsersPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const role = user?.role || 'user'

  if (role === 'user') {
    navigate({ to: '/dashboard' })
    return null
  }
  return <AdminUsersTable />
}
