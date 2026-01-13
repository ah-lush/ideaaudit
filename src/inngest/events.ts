export type Events = {
  'validation/requested': {
    data: {
      jobId: string
      userId: string
      projectName: string
      idea: string
      industry: string
      team: string
    }
  }
  'validation/completed': {
    data: {
      jobId: string
      userId: string
      insightId: string
    }
  }
  'validation/failed': {
    data: {
      jobId: string
      userId: string
      error: string
    }
  }
  'validation/progress': {
    data: {
      jobId: string
      progress: number
      currentStep: string
    }
  }
}
