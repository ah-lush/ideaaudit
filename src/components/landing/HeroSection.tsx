import { Button } from '@/components/ui/button'
import { Link } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div variants={itemVariants} className="mb-6 inline-flex">
            <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/20 backdrop-blur-sm px-4 py-2 text-sm">
              <motion.div
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [1, 1, 0.5, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Sparkles className="h-4 w-4 text-primary" />
              </motion.div>
              <span className="font-medium text-primary-foreground">
                AI-Powered Startup Validation
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Validate Your Startup
            <span className="bg-linear-to-r from-primary to-primary/70 bg-clip-text text-primary">
              {' '}
              Idea in Minutes
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mb-10 text-lg text-gray-200 md:text-xl"
          >
            Get comprehensive market analysis, competitive insights, and
            actionable feedback from AI. Make informed decisions before you
            build.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link to="/auth/signup">
              <Button size="lg" className="min-w-40 text-base">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button
                size="lg"
                variant="outline"
                className="min-w-40 text-base bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                View Pricing
              </Button>
            </Link>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-sm text-gray-300"
          >
            No credit card required. 3 free validations every month.
          </motion.p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-64 bg-linear-to-t from-gray-950 via-gray-950/80 to-transparent" />
    </section>
  )
}
