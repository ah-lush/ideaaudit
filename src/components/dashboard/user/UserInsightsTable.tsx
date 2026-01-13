import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TABLE_ANIMATION_VARIANTS } from '@/lib/constants'
import type { Insight } from '@/types/insight'
import { Link } from '@tanstack/react-router'
import type { ColumnDef } from '@tanstack/react-table'
import { motion } from 'framer-motion'
import { ArrowRight, Filter, Loader2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { DataTable } from '../shared/DataTable'
import { StatusBadge } from '../shared/StatusBadge'
import { useTRPC } from '@/integrations/trpc/react'
import { useQuery } from '@tanstack/react-query'

export function UserInsightsTable() {
  const trpc = useTRPC()
  const [statusFilter, setStatusFilter] = useState<'draft' | 'completed' | 'archived' | 'all'>('all')

  // Fetch insights from tRPC
  const { data: insightsData, isLoading } = useQuery(
    trpc.insights.getAll.queryOptions({
      status: statusFilter === 'all' ? undefined : statusFilter,
      limit: 50,
      offset: 0,
    })
  )

  const userInsights = useMemo(() => {
    return insightsData?.items || []
  }, [insightsData])

  const columns = useMemo<ColumnDef<Insight, unknown>[]>(
    () => [
      {
        accessorKey: 'projectName',
        header: 'Project Name',
        cell: ({ row }) => {
          const insight = row.original
          return (
            <Link to="/insights/$id" params={{ id: insight.id }} className="font-medium text-primary hover:underline">
              {insight.projectName}
            </Link>
          )
        },
      },
      {
        accessorKey: 'industry',
        header: 'Industry',
        cell: ({ row }) => <Badge variant="secondary">{row.getValue('industry')}</Badge>,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => <StatusBadge status={row.getValue('status')} progress={row.original.progress} />,
      },
      {
        accessorKey: 'progress',
        header: 'Progress',
        cell: ({ row }) => {
          const progress = row.getValue('progress') as number
          return (
            <div className="w-full">
              <div className="flex items-center gap-2">
                <div className="h-2 w-24 flex-1 rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
                </div>
                <span className="text-xs text-muted-foreground">{progress}%</span>
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: 'createdAt',
        header: 'Created',
        cell: ({ row }) => {
          const date = new Date(row.getValue('createdAt'))
          return <span className="text-sm text-muted-foreground">{date.toLocaleDateString()}</span>
        },
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => {
          const insight = row.original
          return (
            <Link to="/insights/$id" params={{ id: insight.id }}>
              <Button variant="ghost" size="icon">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          )
        },
      },
    ],
    [],
  )

  return (
    <motion.div className="space-y-6" variants={TABLE_ANIMATION_VARIANTS.container} initial="hidden" animate="visible">
      <motion.div
        variants={TABLE_ANIMATION_VARIANTS.item}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Completed Reports</h2>
          <p className="text-muted-foreground">Browse your archived validation reports and insights.</p>
        </div>
      </motion.div>

      <motion.div
        className="flex items-center justify-between rounded-lg border bg-card p-4 gap-6 flex-wrap"
        variants={TABLE_ANIMATION_VARIANTS.item}
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-muted-foreground">Status:</span>
          <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as typeof statusFilter)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="gap-2"
          onClick={() => setStatusFilter('all')}
          disabled={statusFilter === 'all'}
        >
          <Filter className="h-4 w-4" />
          Reset Filter
        </Button>
      </motion.div>

      <motion.div variants={TABLE_ANIMATION_VARIANTS.item}>
        {isLoading ? (
          <div className="rounded-xl border border-border bg-card p-12">
            <div className="flex flex-col items-center justify-center text-center space-y-4">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <p className="text-muted-foreground">Loading your insights...</p>
            </div>
          </div>
        ) : userInsights.length > 0 ? (
          <DataTable columns={columns} data={userInsights} />
        ) : (
          <div className="rounded-xl border border-border bg-card p-12">
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">No completed reports yet. Once your validations complete successfully, they will appear here.</p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
