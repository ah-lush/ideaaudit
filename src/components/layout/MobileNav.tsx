import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { NAV_LINKS } from '@/lib/constants'
import { Link } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { LogOut, User, X } from 'lucide-react'
import type { AuthUser } from '@/types/auth'
import { useEffect } from 'react'

interface MobileNavProps {
  open: boolean
  onClose: () => void
  isAuthenticated?: boolean
  user?: AuthUser | null
  userInitials?: string
  onLogout?: () => void
}

export function MobileNav({
  open,
  onClose,
  isAuthenticated = false,
  user = null,
  userInitials = 'U',
  onLogout,
}: MobileNavProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50"
            onClick={onClose}
          />

          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 top-0 z-60 h-screen bg-primary"
          >
            <div className="flex h-full flex-col px-4">
              <div className="flex h-16 items-center justify-between">
                <Link
                  to="/"
                  className="flex items-center space-x-2"
                  onClick={onClose}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background">
                    <span className="text-lg font-bold text-primary">IA</span>
                  </div>
                  <span className="font-bold text-primary-foreground">
                    IdeaAudit
                  </span>
                </Link>

                <Button
                  variant="ghost"
                  size="icon"
                  className="text-primary-foreground hover:bg-background/20"
                  onClick={onClose}
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>

              <nav className="flex flex-1 flex-col items-center justify-center space-y-8">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    <Link
                      to={link.href}
                      onClick={onClose}
                      className="block text-center text-3xl font-bold text-primary-foreground transition-colors hover:text-accent"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.5 }}
                className="space-y-4 pb-8"
              >
                {isAuthenticated && user ? (
                  <>
                    <div className="flex items-center justify-center gap-3 rounded-lg bg-background/10 px-4 py-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-background text-primary text-sm font-semibold">
                          {userInitials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <p className="text-sm font-medium text-primary-foreground">
                          {user.name}
                        </p>
                        <p className="text-xs text-primary-foreground/70">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/dashboard"
                      onClick={onClose}
                      className="block"
                    >
                      <Button
                        variant="outline"
                        className="w-full bg-background/10 text-primary-foreground hover:bg-background/20 border-primary-foreground/20"
                        size="lg"
                      >
                        <User className="mr-2 h-4 w-4" />
                        Dashboard
                      </Button>
                    </Link>

                    <Button
                      variant="ghost"
                      className="w-full bg-background/10 text-primary-foreground hover:bg-background/20"
                      size="lg"
                      onClick={() => {
                        onLogout?.()
                        onClose()
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={onClose} className="block">
                      <Button
                        variant="outline"
                        className="w-full bg-background/10 text-primary-foreground hover:bg-background/20 border-primary-foreground/20"
                        size="lg"
                      >
                        Sign In
                      </Button>
                    </Link>
                    <Link to="/signup" onClick={onClose} className="block">
                      <Button
                        className="w-full bg-background text-primary hover:bg-background/90"
                        size="lg"
                      >
                        Get Started
                      </Button>
                    </Link>
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
