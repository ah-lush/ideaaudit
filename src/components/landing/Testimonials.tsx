import { Section } from '@/components/shared/Section'
import { Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { motion } from 'framer-motion'

const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'Founder, TechStart',
    content:
      'IdeaAudit helped me validate my startup idea before investing months of work. The market analysis was spot-on and saved me from going down the wrong path.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Student, CS Major',
    content:
      'Used IdeaAudit for my final year project. The tech stack recommendations and phase breakdown made my project a huge success. Got an A+!',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Product Manager',
    content:
      'We use IdeaAudit to test new product features. The competitive analysis helps us stay ahead and make data-driven decisions.',
    rating: 5,
  },
]

export function Testimonials() {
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
    <Section className="bg-muted/30">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="space-y-12"
      >
        <motion.div variants={itemVariants} className="text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Trusted by Founders Worldwide
          </h2>
          <p className="text-lg text-muted-foreground">
            See what our users have to say about IdeaAudit
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full border-border/50">
                <CardContent className="p-6">
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="mb-6 text-muted-foreground">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {testimonial.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="text-center text-muted-foreground"
        >
          <p className="text-lg">
            <span className="font-bold text-foreground">1,000+</span> founders
            have validated their ideas with IdeaAudit
          </p>
        </motion.div>
      </motion.div>
    </Section>
  )
}
