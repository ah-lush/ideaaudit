import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { AlertCircle, Check, CheckCircle2, Filter, Info, RefreshCw, Trash2 } from 'lucide-react'
import { useState } from 'react'

interface Notification {
  id: string
  type: 'success' | 'warning' | 'info'
  title: string
  message: string
  time: string
  read: boolean
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'success',
    title: 'Insight Completed',
    message: 'Your "AI-Powered Fitness App" analysis is ready! View the detailed report now.',
    time: '2 minutes ago',
    read: false,
  },
  {
    id: '2',
    type: 'info',
    title: 'New Feature Available',
    message: 'Check out our new competitive analysis tool. Compare your idea with 5 competitors at once.',
    time: '1 hour ago',
    read: false,
  },
  {
    id: '3',
    type: 'warning',
    title: 'Usage Limit Warning',
    message: 'You have used 2 of 3 free insights this month. Upgrade to Pro for unlimited insights.',
    time: '1 day ago',
    read: true,
  },
  {
    id: '4',
    type: 'success',
    title: 'Report Downloaded',
    message: 'Your PDF report for "E-Commerce Platform" has been downloaded successfully.',
    time: '2 days ago',
    read: true,
  },
  {
    id: '5',
    type: 'info',
    title: 'Welcome to IdeaAudit!',
    message: 'Start validating your startup ideas today. Create your first insight to get started.',
    time: '3 days ago',
    read: true,
  },
  {
    id: '6',
    type: 'warning',
    title: 'Payment Failed',
    message: 'Your Pro subscription payment failed. Please update your payment method.',
    time: '5 days ago',
    read: true,
  },
  {
    id: '7',
    type: 'success',
    title: 'Pro Subscription Activated',
    message: 'Your Pro subscription is now active. Enjoy unlimited insights and premium features.',
    time: '1 week ago',
    read: true,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

interface NotificationsPageProps {
  isAdmin?: boolean
}

export function NotificationsPage({ isAdmin = false }: NotificationsPageProps) {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all')
  const [selectedType, setSelectedType] = useState<'all' | 'success' | 'warning' | 'info'>('all')

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
      case 'info':
        return <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
    }
  }

  const getTypeColor = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800'
      case 'warning':
        return 'bg-yellow-100 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800'
      case 'info':
        return 'bg-blue-100 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800'
    }
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const clearAllRead = () => {
    setNotifications((prev) => prev.filter((n) => !n.read))
  }

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === 'unread' && notification.read) return false
    if (filter === 'read' && !notification.read) return false
    if (selectedType !== 'all' && notification.type !== selectedType) return false
    return true
  })

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6 p-4 md:p-6 lg:p-8">
      <motion.div
        variants={itemVariants}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Check className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
            <p className="text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              <Check className="mr-2 h-4 w-4" />
              Mark all read
            </Button>
          )}
          {notifications.some((n) => n.read) && (
            <Button variant="outline" size="sm" onClick={clearAllRead}>
              <Trash2 className="mr-2 h-4 w-4" />
              Clear read
            </Button>
          )}
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              {/* Status Filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
                <Filter className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="flex gap-2">
                  <Button
                    variant={filter === 'all' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('all')}
                    className="shrink-0"
                  >
                    All ({notifications.length})
                  </Button>
                  <Button
                    variant={filter === 'unread' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('unread')}
                    className="shrink-0"
                  >
                    Unread ({unreadCount})
                  </Button>
                  <Button
                    variant={filter === 'read' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter('read')}
                    className="shrink-0"
                  >
                    Read ({notifications.length - unreadCount})
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
                <span className="text-sm text-muted-foreground shrink-0">Type:</span>
                <div className="flex gap-2">
                  <Button
                    variant={selectedType === 'all' ? 'outline' : 'ghost'}
                    size="sm"
                    onClick={() => setSelectedType('all')}
                    className="shrink-0"
                  >
                    All
                  </Button>
                  <Button
                    variant={selectedType === 'success' ? 'outline' : 'ghost'}
                    size="sm"
                    onClick={() => setSelectedType('success')}
                    className="shrink-0"
                  >
                    <CheckCircle2 className="mr-1 h-3 w-3 text-green-600 dark:text-green-400" />
                    Success
                  </Button>
                  <Button
                    variant={selectedType === 'warning' ? 'outline' : 'ghost'}
                    size="sm"
                    onClick={() => setSelectedType('warning')}
                    className="shrink-0"
                  >
                    <AlertCircle className="mr-1 h-3 w-3 text-yellow-600 dark:text-yellow-400" />
                    Warning
                  </Button>
                  <Button
                    variant={selectedType === 'info' ? 'outline' : 'ghost'}
                    size="sm"
                    onClick={() => setSelectedType('info')}
                    className="shrink-0"
                  >
                    <Info className="mr-1 h-3 w-3 text-blue-600 dark:text-blue-400" />
                    Info
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={containerVariants} className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <motion.div variants={itemVariants}>
            <Card>
              <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                <RefreshCw className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No notifications found</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  {filter === 'unread' && 'You have no unread notifications.'}
                  {filter === 'read' && 'You have no read notifications.'}
                  {selectedType !== 'all' && `No ${selectedType} notifications found.`}
                  {filter === 'all' && selectedType === 'all' && "You don't have any notifications yet."}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          filteredNotifications.map((notification) => (
            <motion.div key={notification.id} variants={itemVariants}>
              <Card
                className={`transition-all hover:shadow-md ${!notification.read ? 'border-primary/50 bg-primary/5' : ''}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`shrink-0 rounded-full p-2.5 border-2 ${getTypeColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground">{notification.title}</h3>
                          {!notification.read && <Badge className="bg-primary text-primary-foreground">New</Badge>}
                        </div>
                        <span className="text-xs text-muted-foreground shrink-0">{notification.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{notification.message}</p>

                      <div className="flex items-center gap-2">
                        {!notification.read && (
                          <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                            <Check className="mr-1 h-3 w-3" />
                            Mark as read
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteNotification(notification.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="mr-1 h-3 w-3" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </motion.div>
    </motion.div>
  )
}
