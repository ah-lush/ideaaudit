import { InsightReportLayout } from '@/components/insight-report/InsightReportLayout'
import { useTRPC } from '@/integrations/trpc/react'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { Loader2 } from 'lucide-react'

export const Route = createFileRoute('/insights/$id')({
  component: InsightReportRoute,
})

function InsightReportRoute() {
  const { id } = Route.useParams()
  const trpc = useTRPC()

  const { data: insight, isLoading, error } = useQuery(trpc.insights.getById.queryOptions({ id }))

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (error || !insight) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-2">Report Not Found</h1>
        <p className="text-muted-foreground">
          The report you're looking for doesn't exist or you don't have access to it.
        </p>
      </div>
    )
  }

  const insightData = {
    id: insight.id,
    userId: insight.userId,
    projectName: insight.projectName,
    idea: insight.idea,
    industry: insight.industry,
    team: insight.team,
    status: insight.status,
    progress: insight.status === 'completed' ? 100 : 0,
    createdAt: new Date(insight.createdAt),
    updatedAt: new Date(insight.updatedAt),
    overallScore: insight.overallScore ?? undefined,
    report: insight.report,
  }

  return <InsightReportLayout insight={insightData} />
}
