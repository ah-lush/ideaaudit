import { Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function PopularBadge() {
  return (
    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
      <Badge className="gap-1 bg-primary px-3 py-1 text-xs font-semibold">
        <Star className="h-3 w-3 fill-current" />
        Most Popular
      </Badge>
    </div>
  )
}
