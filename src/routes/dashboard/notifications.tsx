import { createFileRoute } from '@tanstack/react-router'
import { NotificationsPage } from '@/components/dashboard/notifications/NotificationsPage'

export const Route = createFileRoute('/dashboard/notifications')({
  component: DashboardNotificationsPage,
})

function DashboardNotificationsPage() {
  return <NotificationsPage />
}
