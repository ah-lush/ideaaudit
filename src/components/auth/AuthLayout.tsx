import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, CheckCircle2, Shield, Zap } from 'lucide-react'
import { type ReactNode } from 'react'

interface AuthLayoutProps {
  children: ReactNode
  title: string
  subtitle: string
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

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-2">
        {/* Left Side - Benefits */}
        <div className="hidden lg:flex lg:flex-col lg:justify-center">
          <Link
            to="/"
            className="mb-8 inline-flex items-center text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to home
          </Link>

          <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            <p className="text-lg text-muted-foreground">{subtitle}</p>

            <div className="space-y-4 pt-4">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon
                return (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex items-center justify-center">
          <Card className="w-full max-w-md border-border/50">
            <CardHeader className="space-y-1 text-center">
              <div className="lg:hidden">
                <h1 className="text-2xl font-bold">{title}</h1>
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              </div>
            </CardHeader>
            <CardContent>{children}</CardContent>
            <CardFooter className="flex justify-center gap-4 text-sm text-muted-foreground lg:hidden">
              <Link to="/" className="flex items-center hover:text-primary">
                <ArrowLeft className="mr-1 h-4 w-4" />
                Back to home
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
