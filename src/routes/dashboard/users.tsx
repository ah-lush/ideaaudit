import { createFileRoute } from '@tanstack/react-router'
import { AdminUsersTable } from '@/components/dashboard/admin/AdminUsersTable'

export const Route = createFileRoute('/dashboard/users')({
  component: DashboardUsersPage,
})

function DashboardUsersPage() {
  return <AdminUsersTable />
}
