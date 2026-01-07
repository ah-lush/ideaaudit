import { InsightReportLayout } from '@/components/insight-report/InsightReportLayout'
import { getInsightById } from '@/data/insights'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/insights/$id')({
  component: InsightReportRoute,
  beforeLoad: async () => {
    if (typeof window !== 'undefined') {
      const isAuthenticated = localStorage.getItem('isAuthenticated')
      if (!isAuthenticated) {
        throw redirect({ to: '/login' })
      }
    }
  },
  loader: async ({ params }) => {
    const insight = getInsightById(params.id)
    if (!insight) {
      throw redirect({ to: '/dashboard' })
    }
    return { insight }
  },
})

function InsightReportRoute() {
  const { insight } = Route.useLoaderData()
  return <InsightReportLayout insight={insight} />
}
