import ReactPDF from '@react-pdf/renderer'
import type { Insight } from '@/types/insight'
import { ValidationReportPDF } from '@/components/pdf-report/PDFDocument'

/**
 * Generate PDF report from insight data
 */
export async function generatePDFReport(insight: Insight): Promise<Buffer> {
  try {
    const pdfStream = await ReactPDF.renderToStream(
      <ValidationReportPDF insight={insight} />
    )

    const chunks: Buffer[] = []
    return new Promise((resolve, reject) => {
      pdfStream.on('data', (chunk: Buffer) => chunks.push(chunk))
      pdfStream.on('end', () => resolve(Buffer.concat(chunks)))
      pdfStream.on('error', reject)
    })
  } catch (error) {
    console.error('PDF generation error:', error)
    throw new Error('Failed to generate PDF report')
  }
}

/**
 * Generate PDF and return as base64 string
 */
export async function generatePDFBase64(insight: Insight): Promise<string> {
  const buffer = await generatePDFReport(insight)
  return buffer.toString('base64')
}
