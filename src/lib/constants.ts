import type { Variants } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  BarChart3,
  Building2,
  FileText,
  GraduationCap,
  Lightbulb,
  Rocket,
  Shield,
  Target,
  User,
  Zap,
} from 'lucide-react'

export interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

export const FEATURES: Feature[] = [
  {
    icon: BarChart3,
    title: 'Market Analysis',
    description: 'Understand your total addressable market, growth rate, and key trends to make informed decisions.',
  },
  {
    icon: Target,
    title: 'Competitive Landscape',
    description: 'Analyze competitors, identify differentiation opportunities, and build your competitive moat.',
  },
  {
    icon: Zap,
    title: 'Phase Breakdown',
    description: 'Get a clear roadmap from MVP to launch with actionable milestones and timelines.',
  },
  {
    icon: Lightbulb,
    title: 'Tech Stack Recommendations',
    description: 'Expert recommendations on the best technologies and tools for your specific project.',
  },
  {
    icon: Shield,
    title: 'Risk Assessment',
    description: 'Identify technical, market, and financial risks before they become problems.',
  },
  {
    icon: FileText,
    title: 'Professional PDF Report',
    description: 'Receive a comprehensive 15+ page PDF documentation you can share with investors and team.',
  },
]

export interface PricingTier {
  id: string
  name: string
  price: string
  subtitle: string
  features: string[]
  ctaText: string
  popular?: boolean
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    subtitle: 'Perfect for trying out',
    features: ['3 validations per month', 'Basic market analysis', 'Standard report', 'Email support'],
    ctaText: 'Get Started Free',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$29',
    subtitle: 'For serious founders',
    features: [
      'Unlimited validations',
      'Advanced market analysis',
      'Detailed competitive landscape',
      'Tech stack recommendations',
      '15+ page PDF report',
      'Priority support',
    ],
    ctaText: 'Start Free Trial',
    popular: true,
  },
]

export interface FAQ {
  question: string
  answer: string
}

export const FAQS: FAQ[] = [
  {
    question: 'How does the AI validation work?',
    answer:
      'Our AI analyzes your startup idea using advanced machine learning models trained on thousands of successful startups. It evaluates market potential, competition, risks, and provides actionable recommendations based on real-world data.',
  },
  {
    question: 'What do I get in the validation report?',
    answer:
      'Each validation includes a comprehensive analysis covering market size and growth, competitive landscape, phase breakdown from MVP to launch, tech stack recommendations, risk assessment, and a professional 15+ page PDF report.',
  },
  {
    question: 'Who is IdeaAudit for?',
    answer:
      'IdeaAudit is perfect for startups validating new ideas, businesses testing new products, students working on FYP projects, and freelancers validating client project ideas.',
  },
  {
    question: 'How long does a validation take?',
    answer:
      'Most validations are completed within 5-10 minutes. You submit your idea through our form, and our AI processes it to generate a comprehensive report.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      'Yes! You can cancel your Pro subscription at any time. You will continue to have access to Pro features until the end of your billing period.',
  },
  {
    question: 'What happens after my free trial ends?',
    answer:
      'After your 7-day free trial, you can continue with the Pro plan for $29/month or downgrade to the Free plan with 3 validations per month.',
  },
]

export interface TargetAudience {
  icon: LucideIcon
  title: string
  description: string
}

export const TARGET_AUDIENCES: TargetAudience[] = [
  {
    icon: Rocket,
    title: 'Startups',
    description: 'Validate your startup idea before building',
  },
  {
    icon: Building2,
    title: 'Businesses',
    description: 'Test new products and features',
  },
  {
    icon: GraduationCap,
    title: 'Students',
    description: 'Perfect for FYP and academic projects',
  },
  {
    icon: User,
    title: 'Freelancers',
    description: 'Validate client project ideas',
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Describe Your Idea',
    description: 'Fill out our simple form with your startup details, target market, and goals.',
  },
  {
    step: '02',
    title: 'AI Analysis',
    description: 'Our AI analyzes your idea using advanced machine learning and industry data.',
  },
  {
    step: '03',
    title: 'Get Your Report',
    description: 'Receive a detailed validation report with market analysis, recommendations, and PDF.',
  },
]

export const NAV_LINKS = [
  { name: 'Features', href: '/#features' },
  { name: 'How It Works', href: '/#how-it-works' },
  { name: 'Pricing', href: '/pricing' },
]

export const FOOTER_LINKS = {
  product: [
    { name: 'Features', href: '/#features' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'About', href: '/#about' },
  ],
  company: [
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
    { name: 'Careers', href: '/careers' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
  ],
}

export const TABLE_ANIMATION_VARIANTS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  } satisfies Variants,

  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
    },
  } satisfies Variants,

  containerSlow: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  } satisfies Variants,

  itemSlow: {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
    },
  } satisfies Variants,
}
