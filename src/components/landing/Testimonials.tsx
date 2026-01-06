import { Section } from '@/components/shared/Section'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'Founder, TechStart',
    content:
      'IdeaAudit helped me validate my startup idea before investing months of work.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Student, CS Major',
    content:
      'The tech stack recommendations made my project a huge success. Got an A+!',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Product Manager',
    content:
      'The competitive analysis helps us stay ahead and make data-driven decisions.',
    rating: 5,
  },
  {
    name: 'David Kim',
    role: 'Startup Advisor',
    content: 'Comprehensive insights that would take weeks to gather manually.',
    rating: 5,
  },
  {
    name: 'Lisa Thompson',
    role: 'Entrepreneur',
    content:
      'Used the PDF report for investor pitches and secured my first funding round.',
    rating: 5,
  },
  {
    name: 'James Wilson',
    role: 'Freelance Developer',
    content:
      'Perfect for validating client ideas before committing to development.',
    rating: 5,
  },
]

// Duplicate for seamless infinite scroll
const SCROLL_TESTIMONIALS = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS]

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

        <div className="space-y-6 overflow-hidden -mx-4 px-4">
          <div className="relative">
            <motion.div
              className="flex gap-6"
              animate={{
                x: [0, -33.33 * SCROLL_TESTIMONIALS.length],
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {SCROLL_TESTIMONIALS.map((testimonial, index) => (
                <div key={`row1-${index}`} className="min-w-80 md:min-w-100">
                  <Card className="group relative h-full overflow-hidden border-border/50 bg-linear-to-br from-background to-muted/20 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="absolute right-4 top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Quote className="h-16 w-16" />
                    </div>

                    <CardContent className="p-6 relative">
                      <div className="mb-3 flex gap-1">
                        {Array.from({ length: testimonial.rating }).map(
                          (_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-primary text-primary"
                            />
                          ),
                        )}
                      </div>
                      <p className="mb-4 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        "{testimonial.content}"
                      </p>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                          <AvatarFallback className="bg-linear-to-br from-primary to-primary/80 text-primary-foreground text-sm font-semibold">
                            {testimonial.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-sm">
                            {testimonial.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="relative">
            <motion.div
              className="flex gap-6"
              animate={{
                x: [-33.33 * SCROLL_TESTIMONIALS.length, 0],
              }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {SCROLL_TESTIMONIALS.map((testimonial, index) => (
                <div key={`row2-${index}`} className="min-w-80 md:min-w-100">
                  <Card className="group relative h-full overflow-hidden border-border/50 bg-linear-to-br from-background to-muted/20 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="absolute right-4 top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Quote className="h-16 w-16" />
                    </div>

                    <CardContent className="p-6 relative">
                      <div className="mb-3 flex gap-1">
                        {Array.from({ length: testimonial.rating }).map(
                          (_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-primary text-primary"
                            />
                          ),
                        )}
                      </div>
                      <p className="mb-4 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        "{testimonial.content}"
                      </p>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                          <AvatarFallback className="bg-linear-to-br from-primary to-primary/80 text-primary-foreground text-sm font-semibold">
                            {testimonial.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-sm">
                            {testimonial.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="relative">
            <motion.div
              className="flex gap-6"
              animate={{
                x: [0, -33.33 * SCROLL_TESTIMONIALS.length],
              }}
              transition={{
                duration: 28,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {SCROLL_TESTIMONIALS.map((testimonial, index) => (
                <div key={`row3-${index}`} className="min-w-80 md:min-w-100">
                  <Card className="group relative h-full overflow-hidden border-border/50 bg-linear-to-br from-background to-muted/20 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="absolute right-4 top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Quote className="h-16 w-16" />
                    </div>

                    <CardContent className="p-6 relative">
                      <div className="mb-3 flex gap-1">
                        {Array.from({ length: testimonial.rating }).map(
                          (_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-primary text-primary"
                            />
                          ),
                        )}
                      </div>
                      <p className="mb-4 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        "{testimonial.content}"
                      </p>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                          <AvatarFallback className="bg-linear-to-br from-primary to-primary/80 text-primary-foreground text-sm font-semibold">
                            {testimonial.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-sm">
                            {testimonial.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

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
