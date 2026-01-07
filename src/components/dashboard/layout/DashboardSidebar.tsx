import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@tanstack/react-router'
import { LogOut, LucideIcon } from 'lucide-react'

interface SidebarNavProps {
  navItems: Array<{ id: string; label: string; icon: LucideIcon; href: string }>
  currentPath: string
  onClose?: () => void
  onLogout: () => void
}

export function DashboardSidebar({ navItems, currentPath, onClose, onLogout }: SidebarNavProps) {
  const isActive = (href: string) => {
    if (currentPath === href) return true
    if (href === '/dashboard') return currentPath === '/dashboard'
    return currentPath.startsWith(href + '/')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-6">
        <Link to="/" className="flex items-center gap-2" onClick={onClose}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span className="text-base font-bold">IA</span>
          </div>
          <span className="text-lg font-bold text-foreground">IdeaAudit</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <li key={item.id}>
                <Link
                  to={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-border p-4">
        <Button
          variant="outline"
          onClick={onLogout}
          className="w-full justify-start gap-3 text-muted-foreground hover:bg-destructive hover:text-destructive-foreground hover:border-destructive"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </Button>
      </div>
    </div>
  )
}
