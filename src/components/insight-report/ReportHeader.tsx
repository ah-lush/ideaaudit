import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Insight } from '@/types/insight'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, Download, Share2 } from 'lucide-react'
import { StatusBadge } from '../dashboard/shared/StatusBadge'

interface ReportHeaderProps {
  insight: Insight
}

export function ReportHeader({ insight }: ReportHeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 sm:hidden">
          <div className="flex items-center gap-3">
            <Link to="/dashboard/insights">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-lg font-bold line-clamp-1">{insight.projectName}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={insight.status} progress={insight.progress} />
            <Badge variant="secondary" className="text-xs">
              {insight.industry}
            </Badge>
            <span className="text-xs text-muted-foreground">{new Date(insight.createdAt).toLocaleDateString()}</span>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="flex-1">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button size="sm" className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </div>

        <div className="hidden sm:flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <Link to="/dashboard/insights">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold">{insight.projectName}</h1>
              <div className="flex items-center gap-2 mt-1">
                <StatusBadge status={insight.status} progress={insight.progress} />
                <Badge variant="secondary">{insight.industry}</Badge>
                <span className="text-sm text-muted-foreground">
                  Created {new Date(insight.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
