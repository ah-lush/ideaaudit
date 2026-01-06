import { Section } from '@/components/shared/Section'
import { HOW_IT_WORKS_STEPS } from '@/lib/constants'
import { motion, type Variants } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export function HowItWorks() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <Section id="how-it-works" className="bg-muted/30">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="space-y-16"
      >
        <motion.div variants={itemVariants} className="text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Get your idea validated in three simple steps
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid gap-8 md:grid-cols-3"
        >
          {HOW_IT_WORKS_STEPS.map((step) => (
            <motion.div
              key={step.step}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative h-full overflow-hidden rounded-2xl border bg-background p-8 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="absolute -right-4 -top-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                  {step.step}
                </div>

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <h3 className="mb-3 text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="text-center">
          <p className="text-sm text-muted-foreground">
            No technical expertise required. Start validating your idea today.
          </p>
        </motion.div>
      </motion.div>
    </Section>
  )
}
