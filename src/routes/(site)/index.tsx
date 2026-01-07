import {
  CTASection,
  FAQSection,
  FeaturesSection,
  HeroSection,
  HowItWorks,
  TargetAudience,
  Testimonials,
} from '@/components/landing'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(site)/')({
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
