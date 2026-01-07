import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DUMMY_INSIGHTS } from '@/data/insights'
import { TABLE_ANIMATION_VARIANTS } from '@/lib/constants'
import type { Insight } from '@/types/insight'
import { Link } from '@tanstack/react-router'
import type { ColumnDef } from '@tanstack/react-table'
import { ArrowRight, Filter, MoreHorizontal } from 'lucide-react'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { DataTable } from '../shared/DataTable'
import { StatusBadge } from '../shared/StatusBadge'

export function AdminInsightsTable() {
  const columns = useMemo<ColumnDef<Insight, unknown>[]>(
    () => [
      {
        accessorKey: 'projectName',
        header: 'Project Name',
        cell: ({ row }) => {
          const insight = row.original
          return (
            <div>
              <Link
                to="/insights/$id"
                params={{ id: insight.id }}
                className="font-medium text-primary hover:underline"
              >
                {insight.projectName}
              </Link>
            </div>
          )
        },
      },
      {
        accessorKey: 'userName',
        header: 'User',
        cell: ({ row }) => {
          const userName = row.getValue('userName') as string
          const initials = userName
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()

          return (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
              <p className="text-sm font-medium">{userName}</p>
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
            <div className="flex items-center gap-2">
              <Link to="/insights/$id" params={{ id: insight.id }}>
                <Button variant="ghost" size="icon">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Edit Status</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )
        },
      },
    ],
    [],
  )

  return (
    <motion.div className="space-y-6" variants={TABLE_ANIMATION_VARIANTS.container} initial="hidden" animate="visible">
      <motion.div variants={TABLE_ANIMATION_VARIANTS.item}>
        <h1 className="text-3xl font-bold tracking-tight">All Insights</h1>
        <p className="text-muted-foreground">View and manage all project validations.</p>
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
        <DataTable columns={columns} data={DUMMY_INSIGHTS} pageSize={20} />
      </motion.div>
    </motion.div>
  )
}
