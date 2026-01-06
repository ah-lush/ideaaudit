import { Section } from '@/components/shared/Section'
import { HOW_IT_WORKS_STEPS } from '@/lib/constants'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <Section id="how-it-works">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="space-y-12"
      >
        <motion.div variants={itemVariants} className="text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Get your idea validated in three simple steps
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="relative mx-auto max-w-4xl"
        >
          <div className="absolute left-1/2 top-0 hidden h-full -translate-x-1/2 md:block">
            <div className="h-full w-0.5 bg-border" />
          </div>

          <div className="space-y-8 md:space-y-12">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <motion.div
                key={step.step}
                variants={itemVariants}
                className="relative md:grid md:grid-cols-2 md:gap-12"
              >
                <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold md:static">
                  {step.step}
                </div>

                <div className="pl-16 md:pl-0">
                  <div
                    className={
                      index % 2 === 0
                        ? 'md:text-right md:pr-12'
                        : 'md:col-start-2 md:pl-12'
                    }
                  >
                    <h3 className="mb-2 text-2xl font-bold">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>

                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <div className="absolute left-6 top-12 hidden md:static md:flex md:items-center md:justify-center">
                    <ArrowRight className="h-6 w-6 text-primary" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Section>
  )
}
