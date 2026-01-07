import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DUMMY_INSIGHTS } from '@/data/insights'
import { useAuth } from '@/hooks/use-auth'
import { TABLE_ANIMATION_VARIANTS } from '@/lib/constants'
import type { Insight } from '@/types/insight'
import { Link } from '@tanstack/react-router'
import type { ColumnDef } from '@tanstack/react-table'
import { ArrowRight, Filter } from 'lucide-react'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { DataTable } from '../shared/DataTable'
import { StatusBadge } from '../shared/StatusBadge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CreateAnalysisDrawer } from './CreateAnalysisDrawer'

export function UserInsightsTable() {
  const { user } = useAuth()

  const userInsights = useMemo(() => {
    return DUMMY_INSIGHTS.filter((i) => i.userId === user?.id)
  }, [user?.id])

  const columns = useMemo<ColumnDef<Insight, unknown>[]>(
    () => [
      {
        accessorKey: 'projectName',
        header: 'Project Name',
        cell: ({ row }) => {
          const insight = row.original
          return (
            <Link
              to="/insights/$id"
              params={{ id: insight.id }}
              className="font-medium text-primary hover:underline"
            >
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
      <motion.div variants={TABLE_ANIMATION_VARIANTS.item} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Insights</h1>
          <p className="text-muted-foreground">View and manage all your project validations.</p>
        </div>
        <CreateAnalysisDrawer />
      </motion.div>

      <motion.div
        className="flex items-center justify-between rounded-lg border bg-card p-4 gap-6 flex-wrap"
        variants={TABLE_ANIMATION_VARIANTS.item}
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-muted-foreground">Status:</span>
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="analyzing">Analyzing</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button variant="ghost" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          Reset Filter
        </Button>
      </motion.div>

      <motion.div variants={TABLE_ANIMATION_VARIANTS.item}>
        {userInsights.length > 0 ? (
          <DataTable columns={columns} data={userInsights} />
        ) : (
          <div className="rounded-xl border border-border bg-card p-12">
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">
                No insights yet. Create your first insight to get started!
              </p>
              <CreateAnalysisDrawer
                trigger={
                  <Button>
                    Create Your First Analysis
                  </Button>
                }
              />
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
