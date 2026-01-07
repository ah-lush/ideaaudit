import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { User } from '@/types/user'
import { Check, X } from 'lucide-react'
import { useState } from 'react'

type DialogMode = 'view' | 'edit'

interface UserDialogProps {
  user: User | null
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: DialogMode
  onSave?: (user: User) => void
}

export function UserDialog({ user, open, onOpenChange, mode, onSave }: UserDialogProps) {
  const [formData, setFormData] = useState<Partial<User>>(user || {})
  const isEdit = mode === 'edit'
  const isView = mode === 'view'

  if (!user) return null

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  const handleSave = () => {
    if (onSave && formData) {
      onSave({ ...user, ...formData } as User)
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit User' : 'User Details'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Update user information and account settings' : 'View user information and account status'}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6 py-4">
          <div className="flex items-center sm:flex-row flex-col gap-4">
            <Avatar className="h-28 w-28">
              <AvatarFallback className="text-lg">{initials}</AvatarFallback>
            </Avatar>
            {isView ? (
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{user.name}</h3>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            ) : (
              <div className=" space-y-2 w-full">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name || user.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email || user.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid gap-4">
            {isView ? (
              <>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm font-medium text-muted-foreground">Role</span>
                  <Badge
                    variant={user.role === 'admin' ? 'default' : 'secondary'}
                    className={user.role === 'admin' ? 'bg-primary/90 hover:bg-primary p-1 px-4' : 'p-1 px-4'}
                  >
                    {user.role}
                  </Badge>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm font-medium text-muted-foreground">Plan</span>
                  <Badge
                    variant={user.plan === 'pro' ? 'default' : 'secondary'}
                    className={user.plan === 'pro' ? 'bg-green-600 hover:bg-green-700 p-1 px-4' : 'p-1 px-4'}
                  >
                    {user.plan}
                  </Badge>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm font-medium text-muted-foreground">Status</span>
                  <Badge
                    variant={user.status === 'active' ? 'default' : 'secondary'}
                    className={
                      user.status === 'active'
                        ? 'bg-green-600/15 text-green-700 dark:text-green-400 border-green-600/30 p-1 px-3'
                        : 'bg-muted p-1 px-3'
                    }
                  >
                    <span
                      className={`flex items-center gap-1.5 ${user.status === 'active' ? '' : 'text-muted-foreground'}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          user.status === 'active' ? 'bg-green-600 dark:bg-green-400' : 'bg-muted-foreground'
                        }`}
                      />
                      {user.status}
                    </span>
                  </Badge>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm font-medium text-muted-foreground">Verified</span>
                  <div className="flex items-center gap-1.5">
                    {user.verified ? (
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        user.verified ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'
                      }`}
                    >
                      {user.verified ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm font-medium text-muted-foreground">Insights</span>
                  <span className="text-sm font-medium">{user.insightsCount}</span>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm font-medium text-muted-foreground">Joined</span>
                  <span className="text-sm text-muted-foreground">{new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <Label htmlFor="plan">Plan</Label>
                  <Select
                    defaultValue={user.plan}
                    onValueChange={(value) => setFormData({ ...formData, plan: value as 'free' | 'pro' })}
                  >
                    <SelectTrigger id="plan" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="free">Free</SelectItem>
                      <SelectItem value="pro">Pro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    defaultValue={user.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value as 'active' | 'inactive' })}
                  >
                    <SelectTrigger id="status" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </div>
        </div>

        <DialogFooter>
          {isView ? (
            <Button onClick={() => onOpenChange(false)}>Close</Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save Changes</Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
