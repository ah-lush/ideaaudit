import { useEffect, useState } from 'react'
import type { ProgressStage } from '@/services/validation/state-schema'

export interface ValidationProgress {
  progress: number
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled'
  currentStep?: string
}

export function useValidationProgress(jobId: string) {
  const [progress, setProgress] = useState<ValidationProgress>({
    progress: 0,
    status: 'pending',
  })
  const [isConnected, setIsConnected] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!jobId) return

    const eventSource = new EventSource(`/api/validation-progress/${jobId}`)

    eventSource.onopen = () => {
      setIsConnected(true)
      setError(null)
    }

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)

        switch (data.type) {
          case 'connected':
            console.log('Progress stream connected')
            break
          case 'progress':
            setProgress({
              progress: data.progress,
              status: data.status,
              currentStep: data.currentStep,
            })
            break
          case 'complete':
            setProgress({
              progress: 100,
              status: data.status,
              currentStep: data.currentStep,
            })
            eventSource.close()
            break
          case 'error':
            setError(data.error)
            eventSource.close()
            break
          case 'timeout':
            setError('Validation timed out')
            eventSource.close()
            break
        }
      } catch (e) {
        console.error('Failed to parse SSE data:', e)
      }
    }

    eventSource.onerror = (err) => {
      console.error('SSE error:', err)
      setError('Connection lost')
      eventSource.close()
    }

    return () => {
      eventSource.close()
    }
  }, [jobId])

  return {
    progress: progress.progress,
    status: progress.status,
    currentStep: progress.currentStep,
    isConnected,
    error,
    isComplete: progress.status === 'completed' || progress.status === 'failed' || progress.status === 'cancelled',
  }
}

// Helper to get readable step name
export function getStepName(step?: string): string {
  if (!step) return 'Initializing'

  const stepNames: Record<string, string> = {
    initializing: 'Initializing...',
    orchestrator: 'Planning research strategy...',
    market_research: 'Analyzing market opportunity...',
    competition: 'Evaluating competitive landscape...',
    tech_stack: 'Recommending technology stack...',
    risk_assessment: 'Assessing potential risks...',
    roadmap: 'Creating implementation roadmap...',
    synthesis: 'Generating final report...',
  }

  return stepNames[step] || step.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
}

// Helper to get step icon
export function getStepIcon(step?: string): string {
  const icons: Record<string, string> = {
    initializing: '🚀',
    orchestrator: '📋',
    market_research: '📊',
    competition: '🎯',
    tech_stack: '⚙️',
    risk_assessment: '⚠️',
    roadmap: '🗺️',
    synthesis: '📝',
  }

  return icons[step] || '⏳'
}
