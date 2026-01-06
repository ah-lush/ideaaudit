import { Section } from '@/components/shared/Section'
import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'

interface FeatureRow {
  feature: string
  free: boolean
  pro: boolean
}

const FEATURES: FeatureRow[] = [
  { feature: 'Validations per month', free: true, pro: true },
  { feature: 'Market analysis', free: true, pro: true },
  { feature: 'Advanced competitive landscape', free: false, pro: true },
  { feature: 'Tech stack recommendations', free: false, pro: true },
  { feature: '15+ page PDF report', free: false, pro: true },
  { feature: 'Priority support', free: false, pro: true },
  { feature: 'Custom branding', free: false, pro: true },
  { feature: 'API access', free: false, pro: true },
]

export function PricingFeatures() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  }

  return (
    <Section>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="space-y-8"
      >
        <motion.div variants={itemVariants} className="text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Compare Features
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that's right for you
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 pr-4 text-left font-semibold">Feature</th>
                <th className="px-4 py-4 text-center font-semibold">Free</th>
                <th className="pl-4 py-4 text-center font-semibold">Pro</th>
              </tr>
            </thead>
            <tbody>
              {FEATURES.map((row, index) => (
                <tr key={index} className="border-b border-border/50">
                  <td className="py-4 pr-4 text-sm font-medium">
                    {row.feature}
                  </td>
                  <td className="px-4 py-4 text-center">
                    {row.free ? (
                      <Check className="mx-auto h-5 w-5 text-primary" />
                    ) : (
                      <X className="mx-auto h-5 w-5 text-muted-foreground/50" />
                    )}
                  </td>
                  <td className="pl-4 py-4 text-center">
                    {row.pro ? (
                      <Check className="mx-auto h-5 w-5 text-primary" />
                    ) : (
                      <X className="mx-auto h-5 w-5 text-muted-foreground/50" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </motion.div>
    </Section>
  )
}
