import { PricingCard, PricingFeatures } from '@/components/pricing'
import { Section } from '@/components/shared/Section'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { PRICING_TIERS } from '@/lib/constants'
import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'

const PRICING_FAQS = [
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      'Yes, you can cancel your Pro subscription at any time. You will continue to have access to Pro features until the end of your billing period.',
  },
  {
    question: 'What happens after my free trial ends?',
    answer:
      'After your 7-day free trial, you can continue with the Pro plan for $29/month or downgrade to the Free plan with 3 validations per month.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards including Visa, Mastercard, and American Express. Payments are processed securely through Stripe.',
  },
  {
    question: 'Is there a discount for annual billing?',
    answer:
      'Yes! You can save 20% by choosing annual billing. Pay $279/year instead of $348/year.',
  },
]

export const Route = createFileRoute('/_site/pricing')({
  component: PricingPage,
})

function PricingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <div className="flex flex-col">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/pricing.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-4xl text-center space-y-6"
          >
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl"
            >
              Simple, Transparent Pricing
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="mx-auto max-w-2xl text-lg text-gray-200 md:text-xl"
            >
              Start free, upgrade when you need more. No hidden fees, cancel
              anytime.
            </motion.p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-64 bg-linear-to-t from-gray-950 via-gray-950/80 to-transparent" />
      </section>
      <Section>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid gap-8 md:grid-cols-2 lg:mx-auto lg:max-w-4xl"
        >
          {PRICING_TIERS.map((tier) => (
            <motion.div key={tier.id} variants={itemVariants}>
              <PricingCard tier={tier} />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <PricingFeatures />

      <Section className="bg-muted/30">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mx-auto max-w-3xl space-y-8"
        >
          <motion.h2
            variants={itemVariants}
            className="text-center text-3xl font-bold tracking-tight md:text-4xl"
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.div variants={itemVariants}>
            <Accordion type="single" collapsible>
              {PRICING_FAQS.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </motion.div>
      </Section>

      <Section>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.h2
            variants={itemVariants}
            className="mb-4 text-2xl font-bold md:text-3xl"
          >
            Start Risk-Free
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mb-8 text-lg text-muted-foreground"
          >
            No credit card required for free tier. Cancel anytime, no questions
            asked.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to="/auth/signup">
              <button
                type="button"
                className="inline-flex h-12 items-center cursor-pointer justify-center rounded-md bg-primary px-8 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Get Started Free
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </Section>
    </div>
  )
}
