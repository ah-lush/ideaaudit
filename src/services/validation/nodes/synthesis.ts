import type { ValidationState } from '../state-schema'
import { updateProgress, addError } from '../state-schema'
import { synthesizeReportWithLLM } from '../llm/synthesis'
import type { InsightReport } from '@/types/insight'

export async function synthesisNode(
  state: ValidationState
): Promise<Partial<ValidationState>> {
  try {
    const {
      projectName,
      description,
      category,
      peopleInvolved,
      marketData,
      competitorData,
      techStackData,
      riskData,
      roadmapData,
    } = state

    // Step 1: Synthesize all data into final report
    let finalReport = await synthesizeReportWithLLM({
      projectName,
      description,
      category,
      teamSize: peopleInvolved || 1,
      marketAnalysis: marketData,
      competitiveAnalysis: competitorData,
      techRecommendations: techStackData,
      riskAssessment: riskData,
      roadmap: roadmapData,
    })

    // Handle case where LLM wraps response in a container object (e.g., { InsightReport: {...} })
    if (!finalReport.executiveSummary && typeof finalReport === 'object') {
      const keys = Object.keys(finalReport)
      if (keys.length === 1 && typeof (finalReport as any)[keys[0]] === 'object') {
        finalReport = (finalReport as any)[keys[0]]
      }
    }

    // Validate that finalReport has required fields
    if (!finalReport || !finalReport.executiveSummary) {
      console.error('[Synthesis] Failed - finalReport structure:', JSON.stringify(finalReport, null, 2).slice(0, 1000))
      throw new Error('LLM failed to generate a complete report')
    }

    // Step 2: Calculate overall score
    const overallScore = calculateOverallScore(finalReport)

    return updateProgress(state, 'synthesis', {
      finalReport: {
        executiveSummary: finalReport.executiveSummary,
        marketAnalysis: finalReport.marketAnalysis,
        competition: finalReport.competition,
        roadmap: finalReport.roadmap,
        techStack: finalReport.techStack,
        risks: finalReport.risks,
        // New sections
        targetAudience: finalReport.targetAudience,
        swotAnalysis: finalReport.swotAnalysis,
        businessModel: finalReport.businessModel,
        goToMarketStrategy: finalReport.goToMarketStrategy,
        financialProjections: finalReport.financialProjections,
        successMetrics: finalReport.successMetrics,
        fundingStrategy: finalReport.fundingStrategy,
      },
      overallScore,
    })
  } catch (error) {
    return addError(state, 'synthesis', error instanceof Error ? error.message : 'Report synthesis failed')
  }
}

function calculateOverallScore(report: InsightReport): number {
  // Handle competition which can be array or object
  const competitors = Array.isArray(report.competition)
    ? report.competition
    : (report.competition as any)?.competitors || []

  const scores = [
    report.marketAnalysis?.viabilityScore || 70,
    competitors.reduce((acc: number, comp: any) => acc + (comp.competitiveAdvantage || 70), 0) / (competitors.length || 1) || 70,
    report.techStack?.reduce((acc: number, tech: any) => acc + (tech.feasibility || 70), 0) / (report.techStack?.length || 1) || 70,
    report.risks?.reduce((acc: number, risk: any) => acc + (100 - (risk.severity || 30)), 0) / (report.risks?.length || 1) || 70,
  ]

  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
}
