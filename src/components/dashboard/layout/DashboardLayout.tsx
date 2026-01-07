import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useAuth } from '@/hooks/use-auth'
import { useUserRole } from '@/hooks/use-user-role'
import { ADMIN_NAV_ITEMS, USER_NAV_ITEMS } from '@/lib/dashboard-constants'
import { useLocation } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useState } from 'react'
import { DashboardHeader } from './DashboardHeader'
import { DashboardSidebar } from './DashboardSidebar'

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout } = useAuth()
  const role = useUserRole()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navItems = role === 'user' ? USER_NAV_ITEMS : ADMIN_NAV_ITEMS
  const currentPath = location.pathname

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  const userInitials = user?.name ? getInitials(user.name) : 'U'

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:w-64 lg:flex lg:flex-col lg:border-r lg:border-border lg:bg-background">
        <DashboardSidebar navItems={navItems} currentPath={currentPath} onLogout={handleLogout} />
      </aside>
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation Menu</SheetTitle>
          </SheetHeader>
          <DashboardSidebar
            navItems={navItems}
            currentPath={currentPath}
            onClose={() => setMobileMenuOpen(false)}
            onLogout={handleLogout}
          />
        </SheetContent>
      </Sheet>

      <div className="flex w-full flex-col lg:pl-64">
        <DashboardHeader
          role={role}
          userName={user?.name}
          userInitials={userInitials}
          onMobileMenuOpen={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="w-full min-w-0 px-4 py-4 md:px-6 md:py-6">{children}</div>
        </main>
      </div>
    </div>
  )
}
