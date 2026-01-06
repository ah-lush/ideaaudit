import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { PricingTier } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Link } from '@tanstack/react-router'
import { Check } from 'lucide-react'
import { PopularBadge } from './PopularBadge'

interface PricingCardProps {
  tier: PricingTier
}

export function PricingCard({ tier }: PricingCardProps) {
  const isPopular = tier.popular

  return (
    <Card
      className={cn(
        'relative flex flex-col border-border/50 transition-all duration-300',
        isPopular
          ? 'border-primary shadow-lg shadow-primary/10 scale-105'
          : 'hover:border-primary/50 hover:shadow-lg',
      )}
    >
      {isPopular && <PopularBadge />}

      <CardHeader>
        <CardTitle className="text-2xl">{tier.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{tier.subtitle}</p>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-4xl font-bold">{tier.price}</span>
          <span className="text-muted-foreground">/month</span>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-6">
        <Link
          to={tier.id === 'free' ? '/auth/signup' : '/auth/signup'}
          className="w-full"
        >
          <Button
            variant={isPopular ? 'default' : 'outline'}
            className="w-full"
            size="lg"
          >
            {tier.ctaText}
          </Button>
        </Link>

        <ul className="space-y-3">
          {tier.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="h-5 w-5 shrink-0 text-primary" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        {isPopular && (
          <p className="mt-auto text-center text-xs text-muted-foreground">
            7-day free trial, then {tier.price}/month
          </p>
        )}
      </CardContent>
    </Card>
  )
}
