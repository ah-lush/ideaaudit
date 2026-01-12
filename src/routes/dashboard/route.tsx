import DashboardLayout from '@/components/dashboard/layout/DashboardLayout'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayoutWrapper,
  beforeLoad: async () => {
    if (typeof window !== 'undefined') {
      const authStorage = localStorage.getItem('auth-storage')
      if (!authStorage) {
        throw redirect({ to: '/login' })
      }
      try {
        const { state } = JSON.parse(authStorage)
        if (!state?.isAuthenticated || !state?.user) {
          throw redirect({ to: '/login' })
        }
      } catch {
        throw redirect({ to: '/login' })
      }
    }
  },
})

function DashboardLayoutWrapper() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  )
}
