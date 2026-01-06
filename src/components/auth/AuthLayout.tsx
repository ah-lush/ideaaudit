import { Card, CardContent } from '@/components/ui/card'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, CheckCircle2, Shield, Zap } from 'lucide-react'
import { type ReactNode } from 'react'

interface AuthLayoutProps {
  children: ReactNode
  title: string
  subtitle: string
  bgImage?: string
}

const BENEFITS = [
  {
    icon: CheckCircle2,
    title: 'Validate Your Idea',
    description: 'Get comprehensive market analysis in minutes',
  },
  {
    icon: Zap,
    title: 'AI-Powered Insights',
    description: 'Advanced algorithms analyze your startup',
  },
  {
    icon: Shield,
    title: 'Risk Assessment',
    description: 'Identify potential risks before you build',
  },
]

export function AuthLayout({
  children,
  title,
  subtitle,
  bgImage,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen lg:min-h-0">
      <div className="hidden lg:flex lg:flex-1 lg:flex-col overflow-hidden relative">
        {bgImage && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${bgImage}')` }}
            />
            <div className="absolute inset-0 bg-black/60" />
          </>
        )}

        <div className="relative z-10 flex h-full flex-col py-12">
          <div className="px-12">
            <Link
              to="/"
              className="inline-flex items-center text-primary-foreground/80 hover:text-primary-foreground w-fit"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to home
            </Link>
          </div>

          <div className="flex-1 flex flex-col justify-center px-12">
            <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
              {title}
            </h1>
            <p className="text-xl text-gray-200 mb-8">{subtitle}</p>

            <div className="space-y-6">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon
                return (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                      <Icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-gray-300">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="px-12">
            <p className="text-sm text-gray-400">
              © 2025 IdeaAudit. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 lg:min-h-screen">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-6">
            <Link
              to="/"
              className="inline-flex items-center text-muted-foreground hover:text-primary mb-4 text-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to home
            </Link>
            <h1 className="text-2xl font-bold tracking-tight mb-2">{title}</h1>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>

          <Card className="border-border/50">
            <CardContent className="p-4 sm:p-6">{children}</CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
