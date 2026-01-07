import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import { NotificationDropdown } from './NotificationDropdown'

interface DashboardHeaderProps {
  role: string
  userName?: string
  userInitials: string
  onMobileMenuOpen: () => void
  onCreateInsight?: () => void
}

export function DashboardHeader({ role, userName, userInitials, onMobileMenuOpen }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 px-4 md:px-6">
      <Button variant="ghost" size="icon" className="shrink-0 lg:hidden" onClick={onMobileMenuOpen}>
        <Menu className="h-5 w-5" />
      </Button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-semibold text-foreground">
          {role === 'admin' ? 'Admin Dashboard' : 'Dashboard'}
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <NotificationDropdown />

        <div className="hidden sm:flex items-center gap-2 rounded-lg bg-accent/50 px-2 py-1.5">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
              {userInitials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 max-w-32">
            <p className="truncate text-sm font-medium text-foreground">{userName || 'Demo User'}</p>
            <p className="truncate text-xs text-muted-foreground capitalize">{role}</p>
          </div>
        </div>

        <Avatar className="h-8 w-8 shrink-0 sm:hidden">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
            {userInitials}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
