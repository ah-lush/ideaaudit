import { Section } from '@/components/shared/Section'
import { Button } from '@/components/ui/button'
import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <Section className="bg-primary/5">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="mx-auto max-w-3xl text-center"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-6 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
        >
          Ready to Validate Your Idea?
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="mb-10 text-lg text-muted-foreground md:text-xl"
        >
          Join thousands of founders who have validated their startup ideas with
          AI-powered analysis
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link to="/auth/signup">
            <Button size="lg" className="min-w-50 text-base">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/pricing">
            <Button
              size="lg"
              variant="outline"
              className="min-w-50 text-base"
            >
              View Pricing
            </Button>
          </Link>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mt-6 text-sm text-muted-foreground"
        >
          No credit card required. 3 free validations every month.
        </motion.p>
      </motion.div>
    </Section>
  )
}
