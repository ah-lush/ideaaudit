import {
  LayoutDashboard,
  FileText,
  Settings,
  Users,
  Bell,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  id: string
  label: string
  icon: LucideIcon
  href: string
}

export const USER_NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { id: 'insights', label: 'Insights', icon: FileText, href: '/dashboard/insights' },
  { id: 'notifications', label: 'Notifications', icon: Bell, href: '/dashboard/notifications' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/dashboard/settings' },
]

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { id: 'users', label: 'Users', icon: Users, href: '/dashboard/users' },
  { id: 'insights', label: 'All Insights', icon: FileText, href: '/dashboard/insights' },
  { id: 'notifications', label: 'Notifications', icon: Bell, href: '/dashboard/notifications' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/dashboard/settings' },
]

export const INDUSTRIES = [
  'Climate Tech',
  'Fintech',
  'Healthcare',
  'E-commerce',
  'SaaS',
  'EdTech',
  'AgriTech',
  'CleanTech',
  'AI/ML',
  'Consumer Apps',
  'Other',
]

export const TEAM_SIZES = [
  'Solo',
  '2-5 people',
  '6-10 people',
  '10+ people',
]

export const DASHBOARD_PAGE_SIZE = 10
