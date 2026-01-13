export const IDEA_CATEGORIES = [
  // Technology & Software (10)
  'SaaS - B2B',
  'SaaS - B2C',
  'Developer Tools',
  'AI & Machine Learning',
  'Blockchain & Web3',
  'Cybersecurity',
  'Cloud Infrastructure',
  'Mobile Apps',
  'Gaming',
  'AR/VR',

  // Industry-Specific Tech (12)
  'FinTech',
  'HealthTech',
  'EdTech',
  'PropTech (Real Estate)',
  'LegalTech',
  'InsurTech',
  'AgriTech',
  'FoodTech',
  'RetailTech',
  'LogisticsTech',
  'HRTech',
  'MarTech',

  // Consumer & Marketplace (8)
  'E-commerce',
  'Marketplace - Services',
  'Marketplace - Goods',
  'Social Media',
  'Content & Media',
  'Travel & Hospitality',
  'Fitness & Wellness',
  'Home & Lifestyle',

  // Sustainability & Impact (5)
  'GreenTech',
  'Clean Energy',
  'Climate Tech',
  'Social Impact',
  'Circular Economy',

  // Hardware & IoT (3)
  'Hardware & Electronics',
  'IoT & Smart Devices',
  'Robotics & Automation',

  // Other (2)
  'Biotech & Life Sciences',
  'Other',
] as const

export type IdeaCategory = typeof IDEA_CATEGORIES[number]

// Helper functions for categories
export function getCategoryGroup(category: IdeaCategory): string {
  const techCategories = ['SaaS - B2B', 'SaaS - B2C', 'Developer Tools', 'AI & Machine Learning', 'Blockchain & Web3', 'Cybersecurity', 'Cloud Infrastructure', 'Mobile Apps', 'Gaming', 'AR/VR']
  const industryCategories = ['FinTech', 'HealthTech', 'EdTech', 'PropTech (Real Estate)', 'LegalTech', 'InsurTech', 'AgriTech', 'FoodTech', 'RetailTech', 'LogisticsTech', 'HRTech', 'MarTech']
  const consumerCategories = ['E-commerce', 'Marketplace - Services', 'Marketplace - Goods', 'Social Media', 'Content & Media', 'Travel & Hospitality', 'Fitness & Wellness', 'Home & Lifestyle']
  const sustainabilityCategories = ['GreenTech', 'Clean Energy', 'Climate Tech', 'Social Impact', 'Circular Economy']
  const hardwareCategories = ['Hardware & Electronics', 'IoT & Smart Devices', 'Robotics & Automation']

  if (techCategories.includes(category)) return 'Technology & Software'
  if (industryCategories.includes(category)) return 'Industry-Specific Tech'
  if (consumerCategories.includes(category)) return 'Consumer & Marketplace'
  if (sustainabilityCategories.includes(category)) return 'Sustainability & Impact'
  if (hardwareCategories.includes(category)) return 'Hardware & IoT'
  return 'Other'
}

export const CATEGORY_GROUPS = [
  'Technology & Software',
  'Industry-Specific Tech',
  'Consumer & Marketplace',
  'Sustainability & Impact',
  'Hardware & IoT',
  'Other',
] as const
