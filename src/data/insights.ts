import type { Insight } from '@/types/insight'

export const DUMMY_INSIGHTS: Insight[] = [
  {
    id: '1',
    userId: '1',
    userName: 'John Doe',
    projectName: 'EcoTrack',
    idea: 'A mobile app that tracks carbon footprint based on daily activities including transportation, food consumption, and energy usage. Users can scan receipts, log travel, and connect smart home devices to automatically track emissions.',
    industry: 'Climate Tech',
    team: 'Solo',
    status: 'completed',
    progress: 100,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-16'),
    report: {
      executiveSummary:
        'EcoTrack addresses the growing consumer demand for sustainability tracking and carbon footprint management. With increasing climate awareness and corporate sustainability goals, the market is primed for a consumer-friendly carbon tracking solution. The idea shows strong potential with a clear value proposition and a large addressable market.',
      marketAnalysis: {
        tam: '$12.5B',
        sam: '$3.2B',
        som: '$800M',
        cagr: '18.5%',
        trends: [
          'Increased consumer climate awareness',
          'Corporate sustainability mandates',
          'Growing carbon credit markets',
          'Smart home adoption',
        ],
        keyMarkets: ['North America', 'Europe', 'Asia Pacific'],
      },
      competition: [
        {
          name: 'Klima',
          description: 'Carbon tracking app focused on lifestyle choices and monthly subscriptions',
          strengths: ['Strong brand presence', 'EU market focus', 'User-friendly interface'],
          weaknesses: ['Limited features', 'Premium pricing model', 'No smart home integration'],
          marketShare: '15%',
        },
        {
          name: 'Capture',
          description: 'Business-focused carbon accounting platform',
          strengths: ['Enterprise features', 'API integrations', 'Comprehensive reporting'],
          weaknesses: ['Complex for consumers', 'High price point', 'B2B focus'],
          marketShare: '12%',
        },
        {
          name: 'Joro',
          description: 'Mobile-first carbon tracking with card integration',
          strengths: ['Bank integration', 'Automatic tracking', 'Clean design'],
          weaknesses: ['Limited geographic availability', 'US-focused', 'Basic analytics'],
          marketShare: '8%',
        },
      ],
      roadmap: [
        {
          phase: 'MVP',
          title: 'Minimum Viable Product',
          duration: '3 months',
          milestones: [
            'Core tracking features (manual input)',
            'Basic analytics dashboard',
            'User authentication',
            'Mobile app (iOS/Android)',
          ],
          resources: ['1 Full-stack developer', '1 UI/UX designer', '1 Product manager'],
        },
        {
          phase: 'Beta',
          title: 'Public Beta Launch',
          duration: '3 months',
          milestones: [
            'Receipt scanning integration',
            'Smart home device connections',
            'Gamification features',
            'Social sharing capabilities',
          ],
          resources: ['2 Full-stack developers', '1 Mobile developer', '1 ML engineer'],
        },
        {
          phase: 'Launch',
          title: 'Official Launch',
          duration: '2 months',
          milestones: [
            'Premium subscription tier',
            'Carbon offset marketplace',
            'API for third-party integrations',
            'Marketing and PR campaign',
          ],
          resources: ['3 Full-stack developers', '1 Mobile developer', '1 Growth marketer'],
        },
        {
          phase: 'Scale',
          title: 'Growth & Expansion',
          duration: '6+ months',
          milestones: [
            'Enterprise offering',
            'International expansion (EU, Asia)',
            'Advanced AI recommendations',
            'Partnership integrations',
          ],
          resources: ['5+ Full-stack developers', '2 Mobile developers', '1 Data scientist'],
        },
      ],
      techStack: [
        {
          category: 'Frontend - Mobile',
          recommendations: [
            {
              name: 'React Native',
              reason: 'Cross-platform development with single codebase, large community, excellent performance',
              complexity: 'medium',
            },
            {
              name: 'TypeScript',
              reason: 'Type safety reduces bugs and improves developer experience',
              complexity: 'low',
            },
          ],
        },
        {
          category: 'Frontend - Web',
          recommendations: [
            {
              name: 'Next.js',
              reason: 'SSR/SSG for SEO, API routes, excellent performance',
              complexity: 'medium',
            },
            {
              name: 'Tailwind CSS',
              reason: 'Rapid UI development, consistent design system',
              complexity: 'low',
            },
          ],
        },
        {
          category: 'Backend',
          recommendations: [
            {
              name: 'Node.js + Express',
              reason: 'JavaScript stack consistency, rich ecosystem, scalable',
              complexity: 'low',
            },
            {
              name: 'PostgreSQL',
              reason: 'Relational data, ACID compliance, excellent for transactional data',
              complexity: 'medium',
            },
          ],
        },
        {
          category: 'Infrastructure',
          recommendations: [
            {
              name: 'AWS/Vercel',
              reason: 'Scalable cloud infrastructure, managed services',
              complexity: 'medium',
            },
            {
              name: 'Redis',
              reason: 'Caching layer for API responses and session management',
              complexity: 'low',
            },
          ],
        },
      ],
      risks: [
        {
          category: 'market',
          level: 'medium',
          description: 'Competition from established players with more resources',
          mitigation:
            'Focus on unique features (smart home integration, receipt scanning) and superior UX. Target underserved demographics first.',
        },
        {
          category: 'technical',
          level: 'low',
          description: 'Smart home API integrations may be complex and limited',
          mitigation:
            'Start with manual input and popular devices (Nest, Ecobee). Expand integration library over time.',
        },
        {
          category: 'financial',
          level: 'medium',
          description: 'User acquisition costs may be high in a competitive market',
          mitigation:
            'Leverage organic growth through social sharing, partnerships with sustainability organizations, and content marketing.',
        },
        {
          category: 'operational',
          level: 'low',
          description: 'Data accuracy challenges for carbon footprint calculations',
          mitigation:
            'Partner with established carbon accounting databases and use industry-standard emission factors.',
        },
      ],
    },
  },
  {
    id: '2',
    userId: '1',
    userName: 'John Doe',
    projectName: 'FinFlow',
    idea: 'AI-powered personal finance assistant that automatically categorizes transactions, predicts upcoming expenses, and provides personalized savings recommendations based on spending patterns.',
    industry: 'Fintech',
    team: '2-5 people',
    status: 'completed',
    progress: 100,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-03'),
    report: {
      executiveSummary:
        'FinFlow leverages AI to transform personal finance management. The fintech app space is competitive but growing, with increasing consumer demand for automated financial insights. Success will depend on superior AI accuracy, bank integration reliability, and trust-building around financial data security.',
      marketAnalysis: {
        tam: '$18.2B',
        sam: '$4.5B',
        som: '$1.1B',
        cagr: '15.2%',
        trends: [
          'Rise of AI in personal finance',
          'Open banking regulations',
          'Gig economy financial management needs',
          'Neo-bank adoption',
        ],
        keyMarkets: ['North America', 'Europe', 'Southeast Asia'],
      },
      competition: [
        {
          name: 'Cleo',
          description: 'AI-powered finance assistant with conversational interface',
          strengths: ['Strong AI', 'Engaging personality', 'Budgeting features'],
          weaknesses: ['Limited forecasting', 'No investment tracking'],
          marketShare: '18%',
        },
        {
          name: 'PocketSmith',
          description: 'Comprehensive budgeting and forecasting tool',
          strengths: ['Detailed forecasting', 'Budget calendar', 'Multiple currency support'],
          weaknesses: ['Manual categorization', 'Higher price', 'Complex interface'],
          marketShare: '12%',
        },
      ],
      roadmap: [
        {
          phase: 'MVP',
          title: 'Minimum Viable Product',
          duration: '4 months',
          milestones: [
            'Bank account connection (Plaid)',
            'AI transaction categorization',
            'Basic spending insights',
            'iOS/Android apps',
          ],
          resources: ['2 Full-stack developers', '1 ML engineer', '1 Designer'],
        },
        {
          phase: 'Beta',
          title: 'Beta Launch',
          duration: '3 months',
          milestones: [
            'Expense prediction',
            'Savings recommendations',
            'Budget goals and alerts',
            'Web dashboard',
          ],
          resources: ['3 Full-stack developers', '1 ML engineer', '1 QA engineer'],
        },
      ],
      techStack: [
        {
          category: 'Frontend - Mobile',
          recommendations: [
            { name: 'React Native', reason: 'Cross-platform development', complexity: 'medium' },
            { name: 'TypeScript', reason: 'Type safety', complexity: 'low' },
          ],
        },
        {
          category: 'Backend',
          recommendations: [
            { name: 'Python/FastAPI', reason: 'ML integration, async support', complexity: 'medium' },
            { name: 'TensorFlow', reason: 'Transaction categorization ML model', complexity: 'high' },
          ],
        },
      ],
      risks: [
        {
          category: 'technical',
          level: 'medium',
          description: 'Bank API integration reliability and data security',
          mitigation: 'Use established aggregator (Plaid), implement bank-level security, SOC 2 compliance.',
        },
        {
          category: 'market',
          level: 'high',
          description: 'Highly competitive market with established players',
          mitigation: 'Focus on underserved niches (freelancers, gig workers) and superior AI accuracy.',
        },
      ],
    },
  },
  {
    id: '3',
    userId: '2',
    userName: 'Jane Smith',
    projectName: 'CareMatch',
    idea: 'Platform connecting families with vetted caregivers for elderly care. Includes background checks, real-time scheduling, video call consultations, and care plan management tools.',
    industry: 'Healthcare',
    team: '2-5 people',
    status: 'in-progress',
    progress: 65,
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-15'),
  },
  {
    id: '4',
    userId: '1',
    userName: 'John Doe',
    projectName: 'ShopAI',
    idea: 'E-commerce personalization engine that uses AI to recommend products based on browsing behavior, purchase history, and real-time intent. Can be integrated into any online store with a single line of code.',
    industry: 'E-commerce',
    team: 'Solo',
    status: 'completed',
    progress: 100,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-25'),
    report: {
      executiveSummary:
        'ShopAI addresses the massive e-commerce personalization market. With online retailers increasingly competing on customer experience, AI-powered recommendations have become essential. The opportunity is significant but requires sophisticated ML models and seamless integration options.',
      marketAnalysis: {
        tam: '$22.8B',
        sam: '$5.6B',
        som: '$1.4B',
        cagr: '21.3%',
        trends: [
          'AI-first customer experiences',
          'Headless commerce adoption',
          'Privacy-first personalization',
          'Mobile-first shopping',
        ],
        keyMarkets: ['North America', 'Europe', 'Asia Pacific'],
      },
      competition: [
        {
          name: 'Nosto',
          description: 'AI-powered commerce personalization platform',
          strengths: ['Strong ML algorithms', 'Easy integration', 'Real-time optimization'],
          weaknesses: ['Premium pricing', 'Learning curve for configuration'],
          marketShare: '20%',
        },
        {
          name: 'Algolia',
          description: 'Search and discovery API with personalization',
          strengths: ['Fast search', 'Great documentation', 'Scalable infrastructure'],
          weaknesses: ['Personalization is add-on', 'Limited recommendation depth'],
          marketShare: '15%',
        },
      ],
      roadmap: [
        {
          phase: 'MVP',
          title: 'Minimum Viable Product',
          duration: '3 months',
          milestones: [
            'Product recommendation API',
            'Basic analytics dashboard',
            'Shopify, WooCommerce integrations',
            'JavaScript SDK',
          ],
          resources: ['2 Full-stack developers', '1 ML engineer'],
        },
        {
          phase: 'Beta',
          title: 'Beta Launch',
          duration: '3 months',
          milestones: [
            'Advanced behavioral modeling',
            'Email campaign personalization',
            'A/B testing framework',
            'More platform integrations',
          ],
          resources: ['3 Full-stack developers', '1 ML engineer', '1 Developer advocate'],
        },
      ],
      techStack: [
        {
          category: 'ML/AI',
          recommendations: [
            { name: 'TensorFlow/PyTorch', reason: 'Recommendation model training', complexity: 'high' },
            { name: 'scikit-learn', reason: 'Lightweight ML algorithms', complexity: 'medium' },
          ],
        },
        {
          category: 'Backend',
          recommendations: [
            { name: 'Python/FastAPI', reason: 'ML model serving', complexity: 'medium' },
            { name: 'Redis', reason: 'Real-time caching', complexity: 'low' },
          ],
        },
      ],
      risks: [
        {
          category: 'technical',
          level: 'high',
          description: 'ML model accuracy and performance at scale',
          mitigation: 'Start with proven collaborative filtering, iterate with deep learning, extensive testing.',
        },
        {
          category: 'market',
          level: 'medium',
          description: 'Established competitors with deep pockets',
          mitigation: 'Focus on mid-market underserved by enterprise solutions, self-service onboarding.',
        },
      ],
    },
  },
  {
    id: '5',
    userId: '3',
    userName: 'Bob Johnson',
    projectName: 'SkillSwap',
    idea: 'Peer-to-peer skill sharing platform where users can exchange expertise without money. Teachers earn credits they can use to learn from others. Includes video calling, booking system, and skill verification.',
    industry: 'EdTech',
    team: '2-5 people',
    status: 'in-progress',
    progress: 45,
    createdAt: new Date('2024-04-01'),
    updatedAt: new Date('2024-04-10'),
  },
  {
    id: '6',
    userId: '2',
    userName: 'Jane Smith',
    projectName: 'FarmConnect',
    idea: 'Digital marketplace connecting local farmers directly with consumers and restaurants. Features real-time inventory management, dynamic pricing based on supply/demand, and delivery logistics optimization.',
    industry: 'AgriTech',
    team: 'Solo',
    status: 'completed',
    progress: 100,
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-20'),
    report: {
      executiveSummary:
        'FarmConnect tackles farm-to-market inefficiencies while supporting local agriculture. The local food movement is growing, and technology is finally enabling direct farmer-consumer connections at scale. The platform needs strong logistics capabilities and farmer onboarding processes.',
      marketAnalysis: {
        tam: '$8.9B',
        sam: '$2.1B',
        som: '$520M',
        cagr: '16.8%',
        trends: [
          'Farm-to-table movement growth',
          'Supply chain transparency demand',
          'Support local initiatives',
          'Food delivery app fatigue',
        ],
        keyMarkets: ['North America', 'Europe'],
      },
      competition: [
        {
          name: 'FarmersWeb',
          description: 'B2B marketplace for farm buyers',
          strengths: ['Established network', 'Inventory management', 'Restaurant relationships'],
          weaknesses: ['No direct-to-consumer', 'US-only', 'Complex onboarding'],
          marketShare: '22%',
        },
        {
          name: 'LocalHarvest',
          description: 'Directory of local farms and CSA programs',
          strengths: ['Large farm database', 'Consumer focus', 'Educational content'],
          weaknesses: ['No transactions', 'Limited features', 'Outdated UI'],
          marketShare: '15%',
        },
      ],
      roadmap: [
        {
          phase: 'MVP',
          title: 'Minimum Viable Product',
          duration: '4 months',
          milestones: [
            'Farmer registration portal',
            'Product listing and inventory',
            'Consumer shopping interface',
            'Basic payment processing',
          ],
          resources: ['2 Full-stack developers', '1 Designer', '1 Operations coordinator'],
        },
        {
          phase: 'Beta',
          title: 'Regional Beta',
          duration: '4 months',
          milestones: [
            'Delivery route optimization',
            'Restaurant ordering system',
            'Dynamic pricing algorithm',
            'Mobile apps for farmers',
          ],
          resources: ['3 Full-stack developers', '1 ML engineer', '1 Operations manager'],
        },
      ],
      techStack: [
        {
          category: 'Frontend',
          recommendations: [
            { name: 'Next.js', reason: 'SSR for SEO, fast page loads', complexity: 'medium' },
            { name: 'Tailwind CSS', reason: 'Rapid UI development', complexity: 'low' },
          ],
        },
        {
          category: 'Backend',
          recommendations: [
            { name: 'Node.js', reason: 'Real-time features, scalable', complexity: 'low' },
            { name: 'PostgreSQL', reason: 'Relational data, transactions', complexity: 'medium' },
          ],
        },
      ],
      risks: [
        {
          category: 'operational',
          level: 'high',
          description: 'Farmer onboarding and adoption challenges',
          mitigation:
            'Hire regional farmer liaisons, create simple mobile tools, offer subsidies for early adopters.',
        },
        {
          category: 'market',
          level: 'medium',
          description: 'Chicken-and-egg problem (need farmers for buyers, buyers for farmers)',
          mitigation:
            'Start in one region with recruited farmers, pre-sell to restaurants, expand incrementally.',
        },
      ],
    },
  },
  {
    id: '7',
    userId: '3',
    userName: 'Bob Johnson',
    projectName: 'HostHub',
    idea: 'All-in-one platform for short-term rental hosts. Integrates with Airbnb/VRBO to provide smart pricing, automated messaging, cleaning coordination, and maintenance scheduling.',
    industry: 'SaaS',
    team: 'Solo',
    status: 'completed',
    progress: 100,
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-05'),
    report: {
      executiveSummary:
        'HostHub targets the massive short-term rental management market. With the rise of professional hosts and investment properties, tools to scale operations are in high demand. The key is seamless integration with existing platforms and providing time-saving automation.',
      marketAnalysis: {
        tam: '$4.2B',
        sam: '$1.1B',
        som: '$280M',
        cagr: '19.5%',
        trends: [
          'Professional hosting as a career',
          'Rental property investment growth',
          'Automation-first operations',
          'Dynamic pricing adoption',
        ],
        keyMarkets: ['North America', 'Europe', 'Australia'],
      },
      competition: [
        {
          name: 'Guesty',
          description: 'Full-service property management platform',
          strengths: ['Comprehensive features', 'Multi-platform integration', 'Enterprise scale'],
          weaknesses: ['High cost', 'Complex setup', 'Steep learning curve'],
          marketShare: '25%',
        },
        {
          name: 'PriceLabs',
          description: 'Dynamic pricing for vacation rentals',
          strengths: ['Excellent pricing algorithms', 'Simple setup', 'Good ROI'],
          weaknesses: ['Pricing only', 'Limited automation', 'No guest communication'],
          marketShare: '18%',
        },
      ],
      roadmap: [
        {
          phase: 'MVP',
          title: 'Minimum Viable Product',
          duration: '3 months',
          milestones: [
            'Airbnb/VRBO API integration',
            'Unified inbox',
            'Smart pricing algorithm',
            'Calendar sync',
          ],
          resources: ['2 Full-stack developers', '1 Data scientist'],
        },
        {
          phase: 'Beta',
          title: 'Beta Launch',
          duration: '3 months',
          milestones: [
            'Automated guest messaging',
            'Cleaning staff scheduling',
            'Maintenance ticket system',
            'Analytics dashboard',
          ],
          resources: ['3 Full-stack developers', '1 Designer'],
        },
      ],
      techStack: [
        {
          category: 'Backend',
          recommendations: [
            { name: 'Node.js', reason: 'API integrations, real-time sync', complexity: 'low' },
            { name: 'PostgreSQL', reason: 'Structured data, transactions', complexity: 'medium' },
          ],
        },
        {
          category: 'ML',
          recommendations: [
            { name: 'Python/scikit-learn', reason: 'Pricing optimization model', complexity: 'high' },
          ],
        },
      ],
      risks: [
        {
          category: 'technical',
          level: 'medium',
          description: 'Platform API rate limits and reliability',
          mitigation: 'Implement caching, batch operations, graceful degradation, multiple API keys.',
        },
        {
          category: 'market',
          level: 'medium',
          description: 'Platform policy changes could break integrations',
          mitigation:
            'Diversify platform support, maintain relationships, build direct host tools as backup.',
        },
      ],
    },
  },
  {
    id: '8',
    userId: '4',
    userName: 'Alice Williams',
    projectName: 'PetPal',
    idea: 'Comprehensive pet care app with health records tracking, vaccination reminders, vet appointment booking, and emergency pet locator. Includes telemedicine consultations and pet insurance marketplace.',
    industry: 'Healthcare',
    team: '2-5 people',
    status: 'pending',
    progress: 0,
    createdAt: new Date('2024-05-01'),
    updatedAt: new Date('2024-05-01'),
  },
  {
    id: '9',
    userId: '5',
    userName: 'Charlie Brown',
    projectName: 'CleanEnergy',
    idea: 'Platform connecting homeowners with solar installers, financing options, and government incentives. Uses satellite data to estimate roof solar potential and provides ROI calculators with real-time energy pricing.',
    industry: 'CleanTech',
    team: '2-5 people',
    status: 'completed',
    progress: 100,
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-02-25'),
    report: {
      executiveSummary:
        'CleanEnergy addresses the booming residential solar market by simplifying the customer journey from interest to installation. The timing is excellent with government incentives, falling solar costs, and growing climate awareness. Success requires accurate solar potential modeling and strong installer partnerships.',
      marketAnalysis: {
        tam: '$15.8B',
        sam: '$3.9B',
        som: '$980M',
        cagr: '22.1%',
        trends: [
          'Residential solar adoption surge',
          'Government incentives expanding',
          'Energy independence concerns',
          'Battery storage growth',
        ],
        keyMarkets: ['North America', 'Europe', 'Australia'],
      },
      competition: [
        {
          name: 'EnergySage',
          description: 'Solar comparison marketplace',
          strengths: ['Large installer network', 'Comprehensive information', 'Established brand'],
          weaknesses: ['Clunky UX', 'Limited automation', 'Lead-based model'],
          marketShare: '28%',
        },
        {
          name: 'Project Solar',
          description: 'Direct-to-consumer solar company',
          strengths: ['Simple process', 'Competitive pricing', 'Good customer service'],
          weaknesses: ['Limited geographic reach', 'Fewer customization options'],
          marketShare: '15%',
        },
      ],
      roadmap: [
        {
          phase: 'MVP',
          title: 'Minimum Viable Product',
          duration: '4 months',
          milestones: [
            'Solar potential calculator',
            'Installer directory and matching',
            'ROI calculator',
            'Lead submission system',
          ],
          resources: ['2 Full-stack developers', '1 Data engineer', '1 Designer'],
        },
        {
          phase: 'Beta',
          title: 'Regional Beta',
          duration: '4 months',
          milestones: [
            'Real-time energy pricing integration',
            'Financing marketplace',
            'Permitting assistance',
            'Installation tracking',
          ],
          resources: ['3 Full-stack developers', '1 Operations manager'],
        },
      ],
      techStack: [
        {
          category: 'Frontend',
          recommendations: [
            { name: 'Next.js', reason: 'SEO, fast performance', complexity: 'medium' },
            { name: 'Mapbox/Google Maps', reason: 'Satellite imagery, location', complexity: 'medium' },
          ],
        },
        {
          category: 'Backend',
          recommendations: [
            { name: 'Python', reason: 'Solar calculation models', complexity: 'medium' },
            { name: 'PostgreSQL', reason: 'Structured data', complexity: 'low' },
          ],
        },
      ],
      risks: [
        {
          category: 'technical',
          level: 'medium',
          description: 'Solar potential estimation accuracy',
          mitigation:
            'Use multiple satellite sources, incorporate manual assessments, iterate on models.',
        },
        {
          category: 'market',
          level: 'medium',
          description: 'Installer relationship management',
          mitigation:
            'Focus on quality over quantity, exclusive partnerships, revenue-sharing model.',
        },
      ],
    },
  },
  {
    id: '10',
    userId: '6',
    userName: 'Diana Prince',
    projectName: 'FitQuest',
    idea: 'Gamified fitness app that turns workouts into RPG adventures. Users level up their character by completing real exercises, battle monsters with reps, and join guilds for group challenges. Uses computer vision for exercise form correction.',
    industry: 'Consumer Apps',
    team: '2-5 people',
    status: 'in-progress',
    progress: 75,
    createdAt: new Date('2024-03-20'),
    updatedAt: new Date('2024-04-05'),
  },
  {
    id: '11',
    userId: '7',
    userName: 'Eve Davis',
    projectName: 'MentorHub',
    idea: 'Professional mentoring platform matching mentors and mentees using AI compatibility scoring. Includes structured curriculum templates, goal tracking, video sessions, and progress analytics. Focus on underrepresented groups in tech.',
    industry: 'EdTech',
    team: 'Solo',
    status: 'completed',
    progress: 100,
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-01-30'),
    report: {
      executiveSummary:
        'MentorHub addresses the mentorship access gap in tech, particularly for underrepresented groups. The platform leverages AI to improve matching quality and provides structure that makes mentorship more effective. The mission-driven approach resonates with both users and corporate sponsors.',
      marketAnalysis: {
        tam: '$3.4B',
        sam: '$850M',
        som: '$210M',
        cagr: '17.8%',
        trends: [
          'DEI initiatives in corporations',
          'Remote work mentorship challenges',
          'Structured learning demand',
          'Employee development focus',
        ],
        keyMarkets: ['North America', 'Europe', 'India'],
      },
      competition: [
        {
          name: 'Chronus',
          description: 'Enterprise mentoring platform',
          strengths: ['Enterprise features', 'Strong matching', 'Analytics'],
          weaknesses: ['Expensive', 'Complex', 'Enterprise-only focus'],
          marketShare: '22%',
        },
        {
          name: 'MentorCruise',
          description: '1:1 mentorship marketplace',
          strengths: ['Quality mentors', 'Simple concept', 'Global network'],
          weaknesses: ['Limited structure', 'Self-serve coordination', 'No AI matching'],
          marketShare: '12%',
        },
      ],
      roadmap: [
        {
          phase: 'MVP',
          title: 'Minimum Viable Product',
          duration: '3 months',
          milestones: [
            'AI mentorship matching',
            'Video session integration',
            'Goal setting and tracking',
            'Structured session templates',
          ],
          resources: ['2 Full-stack developers', '1 ML engineer', '1 Designer'],
        },
        {
          phase: 'Beta',
          title: 'Beta Launch',
          duration: '3 months',
          milestones: [
            'Corporate partnership program',
            'DEI organization partnerships',
            'Progress analytics dashboard',
            'Community features',
          ],
          resources: ['3 Full-stack developers', '1 Partnerships lead'],
        },
      ],
      techStack: [
        {
          category: 'ML/AI',
          recommendations: [
            { name: 'scikit-learn', reason: 'Matching algorithm', complexity: 'medium' },
            { name: 'OpenAI API', reason: 'Conversation analysis and insights', complexity: 'low' },
          ],
        },
        {
          category: 'Frontend',
          recommendations: [
            { name: 'Next.js', reason: 'Fast development, SEO', complexity: 'medium' },
            { name: 'Tailwind CSS', reason: 'Rapid UI development', complexity: 'low' },
          ],
        },
      ],
      risks: [
        {
          category: 'operational',
          level: 'high',
          description: 'Mentor recruitment and retention',
          mitigation:
            'Incentive programs, corporate partnerships, recognition system, streamlined experience.',
        },
        {
          category: 'market',
          level: 'medium',
          description: 'Free alternatives and informal mentorship',
          mitigation:
            'Focus on structured approach, matching quality, and measurable outcomes for corporate buyers.',
        },
      ],
    },
  },
  {
    id: '12',
    userId: '8',
    userName: 'Frank Miller',
    projectName: 'CryptoSafe',
    idea: 'Cryptocurrency portfolio tracker with DeFi yield optimization, tax loss harvesting, and security auditing. Integrates with all major exchanges and wallets to provide unified portfolio view and actionable insights.',
    industry: 'Fintech',
    team: 'Solo',
    status: 'pending',
    progress: 0,
    createdAt: new Date('2024-05-05'),
    updatedAt: new Date('2024-05-05'),
  },
  {
    id: '13',
    userId: '9',
    userName: 'Grace Lee',
    projectName: 'StudyBuddy',
    idea: 'AI study companion that creates personalized study plans, generates practice questions, explains difficult concepts, and tracks learning progress. Uses spaced repetition and active recall techniques for optimal learning.',
    industry: 'EdTech',
    team: '2-5 people',
    status: 'in-progress',
    progress: 55,
    createdAt: new Date('2024-04-15'),
    updatedAt: new Date('2024-04-25'),
  },
  {
    id: '14',
    userId: '10',
    userName: 'Henry Wilson',
    projectName: 'FoodWaste',
    idea: 'B2B platform connecting restaurants/cafes with food waste to food banks, charities, and discount buyers. Includes real-time inventory tracking, automated donation matching, and tax deduction documentation.',
    industry: 'SaaS',
    team: 'Solo',
    status: 'completed',
    progress: 100,
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-15'),
    report: {
      executiveSummary:
        'FoodWaste tackles the massive food waste problem while creating value for businesses and beneficiaries. The environmental impact is significant, and regulatory pressures are increasing. The dual-sided marketplace needs careful balancing, but the mission attracts support.',
      marketAnalysis: {
        tam: '$6.8B',
        sam: '$1.7B',
        som: '$420M',
        cagr: '20.3%',
        trends: [
          'Food waste regulations increasing',
          'ESG initiatives for businesses',
          'Inflation driving cost sensitivity',
          'Food insecurity awareness',
        ],
        keyMarkets: ['North America', 'Europe'],
      },
      competition: [
        {
          name: 'Too Good To Go',
          description: 'Consumer app for discounted food',
          strengths: ['Strong brand', 'Consumer focus', 'Large user base'],
          weaknesses: ['B2C only', 'No charity donation', 'No tax documentation'],
          marketShare: '35%',
        },
        {
          name: 'Food Rescue US',
          description: 'Food donation coordination platform',
          strengths: ['Nonprofit mission', 'Existing networks', 'Grants funding'],
          weaknesses: ['Manual processes', 'Limited technology', 'Regional focus'],
          marketShare: '18%',
        },
      ],
      roadmap: [
        {
          phase: 'MVP',
          title: 'Minimum Viable Product',
          duration: '3 months',
          milestones: [
            'Business inventory tracking',
            'Donation/buy listing creation',
            'Charity buyer matching',
            'Tax documentation generation',
          ],
          resources: ['2 Full-stack developers', '1 Operations coordinator'],
        },
        {
          phase: 'Beta',
          title: 'Regional Beta',
          duration: '4 months',
          milestones: [
            'Automated pickup scheduling',
            'Real-time availability',
            'Corporate ESG reporting',
            'Mobile apps',
          ],
          resources: ['3 Full-stack developers', '1 Operations manager', '1 Designer'],
        },
      ],
      techStack: [
        {
          category: 'Backend',
          recommendations: [
            { name: 'Node.js', reason: 'Real-time features, scalability', complexity: 'low' },
            { name: 'PostgreSQL', reason: 'Relational data integrity', complexity: 'medium' },
          ],
        },
        {
          category: 'Mobile',
          recommendations: [
            { name: 'React Native', reason: 'Cross-platform mobile apps', complexity: 'medium' },
          ],
        },
      ],
      risks: [
        {
          category: 'operational',
          level: 'high',
          description: 'Food safety liability and logistics',
          mitigation:
            'Clear guidelines, liability waivers, temperature monitoring, verified transporter network.',
        },
        {
          category: 'market',
          level: 'medium',
          description: 'Chicken-and-egg marketplace challenge',
          mitigation:
            'Start with donor partnerships, recruit charity buyers, expand to discount buyers gradually.',
        },
      ],
    },
  },
  {
    id: '15',
    userId: '11',
    userName: 'Ivy Chen',
    projectName: 'Artisan',
    idea: 'Platform connecting independent artisans with global customers. Features virtual workshops, made-to-order marketplace, commission customization requests, and artist storytelling tools. Focus on sustainable and ethical craftsmanship.',
    industry: 'E-commerce',
    team: '2-5 people',
    status: 'pending',
    progress: 0,
    createdAt: new Date('2024-05-10'),
    updatedAt: new Date('2024-05-10'),
  },
]

// Helper function to get insights for a specific user
export function getInsightsByUserId(userId: string): Insight[] {
  return DUMMY_INSIGHTS.filter((i) => i.userId === userId)
}

// Helper function to get insights with pagination
export function getInsights(page = 1, pageSize = 10, userId?: string): {
  insights: Insight[]
  total: number
  totalPages: number
} {
  let filteredInsights = userId
    ? DUMMY_INSIGHTS.filter((i) => i.userId === userId)
    : DUMMY_INSIGHTS

  const start = (page - 1) * pageSize
  const end = start + pageSize

  return {
    insights: filteredInsights.slice(start, end),
    total: filteredInsights.length,
    totalPages: Math.ceil(filteredInsights.length / pageSize),
  }
}

// Helper to get insight by ID
export function getInsightById(id: string): Insight | undefined {
  return DUMMY_INSIGHTS.find((i) => i.id === id)
}
