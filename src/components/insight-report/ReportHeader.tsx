import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Insight } from '@/types/insight'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, Download, Share2, Loader2 } from 'lucide-react'
import { StatusBadge } from '../dashboard/shared/StatusBadge'
import { toast } from 'sonner'
import { useTRPC } from '@/integrations/trpc/react'
import { useMutation } from '@tanstack/react-query'

interface ReportHeaderProps {
  insight: Insight
}

export function ReportHeader({ insight }: ReportHeaderProps) {
  const trpc = useTRPC()

  const downloadPDF = useMutation(
    trpc.insights.downloadPDF.mutationOptions({
      onSuccess: (result) => {
        const { data, filename } = result

        // Convert base64 to blob
        const byteCharacters = atob(data)
        const byteArray = new Uint8Array(byteCharacters.length)
        for (let i = 0; i < byteCharacters.length; i++) {
          byteArray[i] = byteCharacters.charCodeAt(i)
        }
        const blob = new Blob([byteArray], { type: 'application/pdf' })

        // Download
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = filename
        link.click()
        URL.revokeObjectURL(url)

        toast.success('PDF downloaded successfully')
      },
      onError: (error) => {
        toast.error('Failed to download PDF')
        console.error(error)
      },
    }),
  )

  const handleDownload = () => {
    downloadPDF.mutate({ id: insight.id })
  }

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
            <Button variant="outline" size="sm" className="flex-1" onClick={() => toast.info('Sharing coming soon!')}>
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button
              size="sm"
              className="flex-1"
              onClick={handleDownload}
              disabled={downloadPDF.isPending}
            >
              {downloadPDF.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </>
              )}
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
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.info('Sharing coming soon!')}
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button
              size="sm"
              onClick={handleDownload}
              disabled={downloadPDF.isPending}
            >
              {downloadPDF.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
