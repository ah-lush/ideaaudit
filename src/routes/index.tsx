import { createFileRoute } from '@tanstack/react-router'
import {
  HeroSection,
  TargetAudience,
  FeaturesSection,
  HowItWorks,
  Testimonials,
  CTASection,
  FAQSection,
} from '@/components/landing'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <TargetAudience />
      <FeaturesSection />
      <HowItWorks />
      <Testimonials />
      <CTASection />
      <FAQSection />
    </div>
  )
}
