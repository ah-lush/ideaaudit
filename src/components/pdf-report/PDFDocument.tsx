import { Document, Page, View, Text } from '@react-pdf/renderer'
import type { Insight, Competition } from '@/types/insight'
import { CoverPage } from './CoverPage'
import { PDFFooter } from './shared/PDFFooter'
import { PDFHeader } from './shared/PDFHeader'
import { PDFStyles } from './shared/PDFStyles'

// Helper function to get executive summary text
function getExecutiveSummaryText(summary: string | { overview: string } | undefined): string {
  if (!summary) return 'No executive summary available.'
  if (typeof summary === 'string') return summary
  return summary.overview || 'No executive summary available.'
}

// Helper function to get market metric value
function getMarketMetricValue(metric: string | { value: string } | undefined): string {
  if (!metric) return 'N/A'
  if (typeof metric === 'string') return metric
  return metric.value || 'N/A'
}

// Helper function to get competitors array
function getCompetitorsArray(competition: Competition[] | { competitors: Competition[] } | undefined): Competition[] {
  if (!competition) return []
  if (Array.isArray(competition)) return competition
  return competition.competitors || []
}

interface ValidationReportPDFProps {
  insight: Insight
}

export function ValidationReportPDF({ insight }: ValidationReportPDFProps) {
  const report = insight.report
  const competitors = getCompetitorsArray(report?.competition)

  return (
    <Document
      title={`${insight.projectName} - Validation Report`}
      author="IdeaAudit"
      subject={`Startup validation for ${insight.projectName}`}
      keywords={`${insight.industry}, startup, validation`}
    >
      {/* Cover Page */}
      <CoverPage insight={insight} />

      {/* Executive Summary */}
      <Page size="A4" style={PDFStyles.page}>
        <PDFHeader title="Executive Summary" />
        <View style={PDFStyles.section}>
          <Text style={PDFStyles.sectionTitle}>Executive Summary</Text>
          {report?.executiveSummary && (
            <Text style={PDFStyles.text}>{getExecutiveSummaryText(report.executiveSummary)}</Text>
          )}
        </View>
        <PDFFooter pageNumber={2} totalPages={8} />
      </Page>

      {/* Market Analysis */}
      <Page size="A4" style={PDFStyles.page}>
        <PDFHeader title="Market Analysis" />
        <View style={PDFStyles.section}>
          <Text style={PDFStyles.sectionTitle}>Market Analysis</Text>
          {report?.marketAnalysis?.marketSize && (
            <View style={PDFStyles.metricCard}>
              <Text style={PDFStyles.metricLabel}>Total Addressable Market (TAM)</Text>
              <Text style={PDFStyles.metricValue}>
                {getMarketMetricValue(report.marketAnalysis.marketSize.tam)}
              </Text>
            </View>
          )}
          {report?.marketAnalysis?.trends && report.marketAnalysis.trends.length > 0 && (
            <>
              <Text style={PDFStyles.subsectionTitle}>Key Trends</Text>
              {report.marketAnalysis.trends.map((trend: string, i: number) => (
                <Text key={i} style={PDFStyles.listItem}>• {trend}</Text>
              ))}
            </>
          )}
        </View>
        <PDFFooter pageNumber={3} totalPages={8} />
      </Page>

      {/* Competition */}
      <Page size="A4" style={PDFStyles.page}>
        <PDFHeader title="Competitive Analysis" />
        <View style={PDFStyles.section}>
          <Text style={PDFStyles.sectionTitle}>Competitive Landscape</Text>
          {competitors.length > 0 ? (
            competitors.map((competitor, i: number) => (
              <View key={i} style={PDFStyles.metricCard}>
                <Text style={PDFStyles.subsectionTitle}>{competitor.name}</Text>
                <Text style={PDFStyles.text}>{competitor.description}</Text>
                {competitor.strengths && competitor.strengths.length > 0 && (
                  <>
                    <Text style={PDFStyles.bold}>Strengths:</Text>
                    {competitor.strengths.map((s: string, j: number) => (
                      <Text key={j} style={PDFStyles.listItem}>• {s}</Text>
                    ))}
                  </>
                )}
              </View>
            ))
          ) : (
            <Text style={PDFStyles.text}>No competitive data available</Text>
          )}
        </View>
        <PDFFooter pageNumber={4} totalPages={8} />
      </Page>

      {/* Roadmap */}
      <Page size="A4" style={PDFStyles.page}>
        <PDFHeader title="Development Roadmap" />
        <View style={PDFStyles.section}>
          <Text style={PDFStyles.sectionTitle}>Implementation Roadmap</Text>
          {report?.roadmap && report.roadmap.length > 0 ? (
            report.roadmap.map((phase: any, i: number) => (
              <View key={i} style={PDFStyles.timelineItem}>
                <Text style={PDFStyles.subsectionTitle}>
                  Phase {i + 1}: {phase.name}
                </Text>
                <Text style={PDFStyles.text}>Duration: {phase.duration}</Text>
                <Text style={PDFStyles.text}>{phase.description}</Text>
                {phase.objectives && phase.objectives.length > 0 && (
                  <>
                    <Text style={PDFStyles.bold}>Key Objectives:</Text>
                    {phase.objectives.map((obj: string, j: number) => (
                      <Text key={j} style={PDFStyles.listItem}>• {obj}</Text>
                    ))}
                  </>
                )}
              </View>
            ))
          ) : (
            <Text style={PDFStyles.text}>No roadmap data available</Text>
          )}
        </View>
        <PDFFooter pageNumber={5} totalPages={8} />
      </Page>

      {/* Tech Stack */}
      <Page size="A4" style={PDFStyles.page}>
        <PDFHeader title="Technology Recommendations" />
        <View style={PDFStyles.section}>
          <Text style={PDFStyles.sectionTitle}>Recommended Technology Stack</Text>
          {report?.techStack && report.techStack.length > 0 ? (
            report.techStack.map((tech: any, i: number) => (
              <View key={i} style={PDFStyles.metricCard}>
                <Text style={PDFStyles.subsectionTitle}>{tech.category}</Text>
                <Text style={PDFStyles.bold}>Recommendation: {tech.recommendation}</Text>
                <Text style={PDFStyles.text}>{tech.justification}</Text>
                {tech.alternatives && tech.alternatives.length > 0 && (
                  <>
                    <Text style={PDFStyles.bold}>Alternatives: {tech.alternatives.join(', ')}</Text>
                  </>
                )}
                <View style={{ flexDirection: 'row', marginTop: 8 }}>
                  <Text style={[PDFStyles.tag, { backgroundColor: '#f1f5f9', color: '#475569' }]}>
                    Feasibility: {tech.feasibility}/100
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={PDFStyles.text}>No tech stack data available</Text>
          )}
        </View>
        <PDFFooter pageNumber={6} totalPages={8} />
      </Page>

      {/* Risk Assessment */}
      <Page size="A4" style={PDFStyles.page}>
        <PDFHeader title="Risk Assessment" />
        <View style={PDFStyles.section}>
          <Text style={PDFStyles.sectionTitle}>Risk Analysis & Mitigation</Text>
          {report?.risks && report.risks.length > 0 ? (
            report.risks.map((risk: any, i: number) => {
              const riskStyle = risk.probability === 'high' ? PDFStyles.riskHigh :
                              risk.probability === 'medium' ? PDFStyles.riskMedium :
                              PDFStyles.riskLow
              return (
                <View key={i} style={riskStyle}>
                  <Text style={PDFStyles.bold}>{risk.title}</Text>
                  <Text style={PDFStyles.text}>{risk.description}</Text>
                  <Text style={PDFStyles.text}>
                    Probability: {risk.probability} | Severity: {risk.severity}/100
                  </Text>
                  <Text style={PDFStyles.bold}>Mitigation Strategy:</Text>
                  <Text style={PDFStyles.text}>{risk.mitigationStrategy}</Text>
                </View>
              )
            })
          ) : (
            <Text style={PDFStyles.text}>No risk data available</Text>
          )}
        </View>
        <PDFFooter pageNumber={7} totalPages={8} />
      </Page>

      {/* Conclusion & Next Steps */}
      <Page size="A4" style={PDFStyles.page}>
        <PDFHeader title="Conclusion" />
        <View style={PDFStyles.section}>
          <Text style={PDFStyles.sectionTitle}>Summary & Next Steps</Text>
          <View style={PDFStyles.metricCard}>
            <Text style={PDFStyles.metricLabel}>Overall Viability Score</Text>
            <Text style={PDFStyles.metricValue}>{insight.overallScore || 0}/100</Text>
          </View>
          <Text style={PDFStyles.subsectionTitle}>Key Takeaways</Text>
          <Text style={PDFStyles.text}>
            This validation report has analyzed the market opportunity, competitive landscape,
            technical requirements, and potential risks for {insight.projectName}.
          </Text>
          <Text style={PDFStyles.subsectionTitle}>Recommended Next Steps</Text>
          <Text style={PDFStyles.listItem}>1. Conduct customer discovery interviews to validate assumptions</Text>
          <Text style={PDFStyles.listItem}>2. Build a minimal viable product (MVP) based on roadmap recommendations</Text>
          <Text style={PDFStyles.listItem}>3. Address high-priority risks identified in this report</Text>
          <Text style={PDFStyles.listItem}>4. Establish key metrics and monitoring systems</Text>
        </View>
        <PDFFooter pageNumber={8} totalPages={8} />
      </Page>
    </Document>
  )
}
