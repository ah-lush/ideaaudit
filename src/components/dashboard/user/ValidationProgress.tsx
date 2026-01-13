import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import { useValidationProgress, getStepName, getStepIcon } from '@/hooks/use-validation-progress'
import { motion } from 'framer-motion'
import { TABLE_ANIMATION_VARIANTS } from '@/lib/constants'

interface ValidationProgressProps {
  jobId: string
  onComplete?: () => void
}

export function ValidationProgress({ jobId, onComplete }: ValidationProgressProps) {
  const { progress, status, currentStep, isConnected, error, isComplete } = useValidationProgress(jobId)

  // Call onComplete when validation is complete
  if (isComplete && onComplete) {
    onComplete()
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    processing: 'bg-blue-100 text-blue-800 border-blue-200',
    completed: 'bg-green-100 text-green-800 border-green-200',
    failed: 'bg-red-100 text-red-800 border-red-200',
    cancelled: 'bg-gray-100 text-gray-800 border-gray-200',
  }

  const statusIcons = {
    pending: <Loader2 className="h-4 w-4 animate-spin" />,
    processing: <Loader2 className="h-4 w-4 animate-spin" />,
    completed: <CheckCircle2 className="h-4 w-4" />,
    failed: <AlertCircle className="h-4 w-4" />,
    cancelled: <AlertCircle className="h-4 w-4" />,
  }

  return (
    <motion.div
      variants={TABLE_ANIMATION_VARIANTS.container}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={TABLE_ANIMATION_VARIANTS.item}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Validation Progress</span>
              <Badge className={statusColors[status]}>
                <span className="mr-1">{statusIcons[status]}</span>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Connection Status */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className={`h-2 w-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
              {isConnected ? 'Live connection' : 'Connecting...'}
            </div>

            {/* Error State */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-800">Validation Error</p>
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Progress Bar */}
            {status === 'processing' || status === 'pending' ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Current Step</span>
                  <span className="text-muted-foreground">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
                {currentStep && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-2xl">{getStepIcon(currentStep)}</span>
                    <span className="text-muted-foreground">{getStepName(currentStep)}</span>
                  </div>
                )}
              </div>
            ) : null}

            {/* Completion State */}
            {isComplete && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
                <h3 className="font-semibold text-green-900 mb-1">
                  {status === 'completed' ? 'Validation Complete!' : 'Validation Failed'}
                </h3>
                <p className="text-sm text-green-700 mb-4">
                  {status === 'completed'
                    ? 'Your validation report is ready to view.'
                    : 'There was an error processing your validation.'}
                </p>
                {status === 'completed' && (
                  <Button onClick={() => window.location.href = '/dashboard/insights'}>
                    View Report
                  </Button>
                )}
              </div>
            )}

            {/* Estimated Time */}
            {status === 'processing' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-700">
                  <strong>Estimated time remaining:</strong> {' '}
                  {Math.ceil((100 - progress) / 10)} minutes
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  This process typically takes 5-10 minutes as we analyze market data,
                  competitors, technology requirements, and more.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
