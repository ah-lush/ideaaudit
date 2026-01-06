import { Section } from '@/components/shared/Section'
import { Card, CardContent } from '@/components/ui/card'
import { TARGET_AUDIENCES } from '@/lib/constants'
import { motion } from 'framer-motion'

export function TargetAudience() {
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
    <Section>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="space-y-12"
      >
        <motion.div variants={itemVariants} className="text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Built for Everyone
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you're a startup, business, student, or freelancer,
            IdeaAudit helps you validate your ideas
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {TARGET_AUDIENCES.map((audience) => {
            const Icon = audience.icon
            return (
              <motion.div key={audience.title} variants={itemVariants}>
                <Card className="group h-full border-border/50 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/5">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">
                      {audience.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {audience.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </motion.div>
    </Section>
  )
}
