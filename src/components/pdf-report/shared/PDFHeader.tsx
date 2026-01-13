import { View, Text, StyleSheet } from '@react-pdf/renderer'
import { PDF_COLORS } from './PDFStyles'

interface PDFHeaderProps {
  title?: string
}

export function PDFHeader({ title }: PDFHeaderProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.brand}>IdeaAudit</Text>
      {title && <Text style={styles.title}>{title}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: PDF_COLORS.primary,
  },
  brand: {
    fontSize: 20,
    fontWeight: 'bold',
    color: PDF_COLORS.primary,
  },
  title: {
    fontSize: 12,
    color: PDF_COLORS.muted,
  },
})
