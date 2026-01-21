import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
}

export function ReportCardSkeleton({ className }: SkeletonProps) {
  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <Skeleton className="h-4 w-32" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-8 w-24 mb-2" />
        <Skeleton className="h-3 w-40" />
      </CardContent>
    </Card>
  )
}

export function ReportChartSkeleton({ className }: SkeletonProps & { height?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <Skeleton className="h-5 w-48" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-64 w-full" />
      </CardContent>
    </Card>
  )
}

export function ReportListSkeleton({ className, items = 4 }: SkeletonProps & { items?: number }) {
  return (
    <Card className={className}>
      <CardHeader>
        <Skeleton className="h-5 w-40" />
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {Array.from({ length: items }).map((_, i) => (
            <div key={i} className="flex items-start gap-3">
              <Skeleton className="h-2 w-2 rounded-full mt-2" />
              <Skeleton className="h-4 flex-1" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function ReportGridSkeleton({
  className,
  cols = 3,
  items = 3,
}: SkeletonProps & { cols?: number; items?: number }) {
  return (
    <div
      className={cn(
        'grid gap-6',
        cols === 2 && 'md:grid-cols-2',
        cols === 3 && 'md:grid-cols-2 lg:grid-cols-3',
        cols === 4 && 'md:grid-cols-2 lg:grid-cols-4',
        className
      )}
    >
      {Array.from({ length: items }).map((_, i) => (
        <ReportCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function ReportSectionSkeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('space-y-6', className)}>
      <ReportGridSkeleton cols={3} items={3} />
      <ReportChartSkeleton />
      <ReportListSkeleton />
    </div>
  )
}
