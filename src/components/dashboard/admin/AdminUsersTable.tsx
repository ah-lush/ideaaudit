import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DUMMY_USERS } from '@/data/users'
import { TABLE_ANIMATION_VARIANTS } from '@/lib/constants'
import type { User } from '@/types/user'
import type { ColumnDef } from '@tanstack/react-table'
import { motion } from 'framer-motion'
import { Ban, Check, Filter, MoreHorizontal, UserCheck, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { DataTable } from '../shared/DataTable'
import { UserDialog } from './UserDialog'

export function AdminUsersTable() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [dialogMode, setDialogMode] = useState<'view' | 'edit'>('view')
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const columns = useMemo<ColumnDef<User, unknown>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'User',
        cell: ({ row }) => {
          const user = row.original
          const initials = user.name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
          return (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: 'role',
        header: 'Role',
        cell: ({ row }) => {
          const role = row.getValue('role') as string
          const isAdmin = role === 'admin'

          return (
            <Badge
              variant={isAdmin ? 'default' : 'secondary'}
              className={isAdmin ? 'bg-primary/90 hover:bg-primary p-1 px-4' : 'p-1 px-4'}
            >
              {role}
            </Badge>
          )
        },
      },
      {
        accessorKey: 'plan',
        header: 'Plan',
        cell: ({ row }) => {
          const plan = row.getValue('plan') as string
          const isPro = plan === 'pro'

          return (
            <Badge
              variant={isPro ? 'default' : 'secondary'}
              className={isPro ? 'bg-green-600 hover:bg-green-700 p-1 px-4 ' : 'p-1 px-4'}
            >
              {plan}
            </Badge>
          )
        },
      },
      {
        accessorKey: 'insightsCount',
        header: 'Insights',
        cell: ({ row }) => <span className="font-medium">{row.getValue('insightsCount')}</span>,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
          const status = row.getValue('status') as string
          const isActive = status === 'active'

          return (
            <Badge
              variant={isActive ? 'default' : 'secondary'}
              className={
                isActive
                  ? 'bg-green-600/15 text-green-700 dark:text-green-400 border-green-600/30 p-1 px-3'
                  : 'bg-muted p-1 px-3'
              }
            >
              <span className={`flex items-center gap-1.5 ${isActive ? '' : 'text-muted-foreground'}`}>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-green-600 dark:bg-green-400' : 'bg-muted-foreground'}`}
                />
                {status}
              </span>
            </Badge>
          )
        },
      },
      {
        accessorKey: 'verified',
        header: 'Verified',
        cell: ({ row }) => {
          const verified = row.getValue('verified') as boolean

          return (
            <div className="flex items-center gap-2">
              {verified ? (
                <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400">
                  <Check className="h-4 w-4" />
                  <span className="text-sm font-medium">Yes</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <X className="h-4 w-4" />
                  <span className="text-sm">No</span>
                </div>
              )}
            </div>
          )
        },
      },
      {
        accessorKey: 'createdAt',
        header: 'Joined',
        cell: ({ row }) => {
          const date = new Date(row.getValue('createdAt'))
          return <span className="text-sm text-muted-foreground">{date.toLocaleDateString()}</span>
        },
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => {
          const user = row.original
          const isActive = user.status === 'active'
          const isVerified = user.verified

          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => {
                    setSelectedUser(user)
                    setDialogMode('view')
                    setIsDialogOpen(true)
                  }}
                >
                  View User
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setSelectedUser(user)
                    setDialogMode('edit')
                    setIsDialogOpen(true)
                  }}
                >
                  Edit User
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setSelectedUser(user)
                    setDialogMode('edit')
                    setIsDialogOpen(true)
                  }}
                  className={isActive ? 'text-orange-600' : 'text-green-600'}
                >
                  {isActive ? (
                    <>
                      <Ban className="mr-2 h-4 w-4" />
                      Deactivate
                    </>
                  ) : (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Activate
                    </>
                  )}
                </DropdownMenuItem>
                {!isVerified && (
                  <DropdownMenuItem
                    onClick={() => {
                      setSelectedUser(user)
                      setDialogMode('edit')
                      setIsDialogOpen(true)
                    }}
                    className="text-green-600"
                  >
                    <UserCheck className="mr-2 h-4 w-4" />
                    Verify User
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )
        },
      },
    ],
    [],
  )

  return (
    <motion.div className="space-y-6" variants={TABLE_ANIMATION_VARIANTS.container} initial="hidden" animate="visible">
      <motion.div variants={TABLE_ANIMATION_VARIANTS.item}>
        <h1 className="text-3xl font-bold tracking-tight">Users</h1>
        <p className="text-muted-foreground">Manage all users on the platform.</p>
      </motion.div>

      <motion.div
        className="flex items-center justify-between rounded-lg border bg-card p-4 gap-6 flex-wrap"
        variants={TABLE_ANIMATION_VARIANTS.item}
      >
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">Plan:</span>
            <Select defaultValue="all">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Plans</SelectItem>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="pro">Pro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">Joined:</span>
            <Select defaultValue="all-time">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-time">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button variant="ghost" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          Reset Filters
        </Button>
      </motion.div>

      <motion.div variants={TABLE_ANIMATION_VARIANTS.item}>
        <DataTable columns={columns} data={DUMMY_USERS} />
      </motion.div>

      <UserDialog
        user={selectedUser}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        mode={dialogMode}
        onSave={(updatedUser) => {
          console.log('Saving user:', updatedUser)
        }}
      />
    </motion.div>
  )
}
