import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TABLE_ANIMATION_VARIANTS } from '@/lib/constants'
import { Link } from '@tanstack/react-router'
import type { ColumnDef } from '@tanstack/react-table'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Clock, Loader2, XCircle, Filter } from 'lucide-react'
import { useMemo, useState } from 'react'
import { DataTable } from '../shared/DataTable'
import { CreateInsightDrawer } from './CreateInsightDrawer'
import { useTRPC } from '@/integrations/trpc/react'
import { useQuery } from '@tanstack/react-query'

interface ValidationJob {
  id: string
  userId: string
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled'
  progress: number
  currentStep: string | null
  projectName: string
  idea: string
  industry: string
  team: string
  inngestJobId: string | null
  inngestRunId: string | null
  reportData: string | null
  errorMessage: string | null
  createdAt: Date
  startedAt: Date | null
  completedAt: Date | null
  updatedAt: Date
  attemptCount: number
  lastAttemptAt: Date | null
}

function JobStatusBadge({ status, progress }: { status: ValidationJob['status']; progress: number }) {
  const variants = {
    pending: { variant: 'secondary' as const, icon: Clock, text: 'Pending' },
    processing: { variant: 'default' as const, icon: Loader2, text: 'Processing' },
    completed: { variant: 'default' as const, icon: CheckCircle, text: 'Completed' },
    failed: { variant: 'destructive' as const, icon: XCircle, text: 'Failed' },
    cancelled: { variant: 'secondary' as const, icon: XCircle, text: 'Cancelled' },
  }

  const config = variants[status]
  const Icon = config.icon

  return (
    <div className="flex items-center gap-2">
      <Badge variant={config.variant} className="gap-1.5">
        <Icon className={`h-3 w-3 ${status === 'processing' ? 'animate-spin' : ''}`} />
        {config.text}
      </Badge>
      {status === 'processing' && (
        <span className="text-xs text-muted-foreground">{progress}%</span>
      )}
    </div>
  )
}

export function ValidationJobsTable() {
  const trpc = useTRPC()
  const [statusFilter, setStatusFilter] = useState<'pending' | 'processing' | 'completed' | 'failed' | 'cancelled' | 'all'>('all')

  // Fetch validation jobs from tRPC
  const { data: jobs, isLoading } = useQuery(
    trpc.validation.getAll.queryOptions({
      status: statusFilter === 'all' ? undefined : statusFilter,
      limit: 50,
      offset: 0,
    })
  )

  const columns = useMemo<ColumnDef<ValidationJob, unknown>[]>(
    () => [
      {
        accessorKey: 'projectName',
        header: 'Project Name',
        cell: ({ row }) => {
          const job = row.original
          return (
            <div className="flex flex-col gap-1">
              <span className="font-medium text-primary">{job.projectName}</span>
              {job.currentStep && job.status === 'processing' && (
                <span className="text-xs text-muted-foreground capitalize">{job.currentStep.replace(/_/g, ' ')}</span>
              )}
            </div>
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
        cell: ({ row }) => <JobStatusBadge status={row.getValue('status')} progress={row.original.progress} />,
      },
      {
        accessorKey: 'progress',
        header: 'Progress',
        cell: ({ row }) => {
          const progress = row.getValue('progress') as number
          const status = row.original.status

          if (status === 'pending') {
            return <span className="text-xs text-muted-foreground">Queued</span>
          }

          return (
            <div className="w-full">
              <div className="flex items-center gap-2">
                <div className="h-2 w-24 flex-1 rounded-full bg-secondary">
                  <div
                    className={`h-full rounded-full transition-all ${
                      status === 'completed' ? 'bg-green-500' :
                      status === 'failed' ? 'bg-destructive' :
                      'bg-primary'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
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
          const job = row.original

          // If completed and has report data, show view button
          if (job.status === 'completed' && job.reportData) {
            return (
              <Link to="/insights/$id" params={{ id: job.id }}>
                <Button variant="ghost" size="sm" className="gap-2">
                  View Report
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            )
          }

          // If failed, show error
          if (job.status === 'failed') {
            return (
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive"
                title={job.errorMessage || 'Validation failed'}
              >
                View Error
              </Button>
            )
          }

          // Otherwise show processing status
          return (
            <span className="text-xs text-muted-foreground">
              {job.status === 'processing' ? 'In Progress...' : 'Waiting...'}
            </span>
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
          <h2 className="text-2xl font-bold tracking-tight">Active Validation Jobs</h2>
          <p className="text-muted-foreground">Track your startup idea validations in real-time.</p>
        </div>
        <CreateInsightDrawer />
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
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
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
              <p className="text-muted-foreground">Loading your validation jobs...</p>
            </div>
          </div>
        ) : jobs && jobs.length > 0 ? (
          <DataTable columns={columns} data={jobs} />
        ) : (
          <div className="rounded-xl border border-border bg-card p-12">
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">No validation jobs yet. Start validating your first idea!</p>
              <CreateInsightDrawer trigger={<Button>Start Your First Validation</Button>} />
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
