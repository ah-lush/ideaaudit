import { Settings } from '@/components/dashboard/shared/Settings'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/settings')({
  component: DashboardSettingsPage,
})

function DashboardSettingsPage() {
  return <Settings />
}
