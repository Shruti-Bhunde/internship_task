export const servicesHero = {
  headline: 'Everything You Need to Launch',
  subheadline:
    'From design to deployment, our services are built to bring your ideas to life with clarity and care.',
  primaryCta: {
    label: 'Start Your Project',
    href: 'https://www.fluxurioustech.com/contact',
  },
  secondaryCta: {
    label: 'View Projects',
    to: '/projects',
  },
}

export const servicesCatalogHeader = {
  eyebrow: 'Tailored Engineering & Design',
  headline: 'Everything You Need to Build, Launch & Scale',
  subtitle:
    'All deliverables, tech stacks, and features clearly defined upfront: no guesswork, no bloated timelines.',
}

export const valuePillars = [
  {
    id: 'rapid-delivery',
    title: 'Rapid Delivery',
    description: 'Turnaround in 3 to 7 days',
  },
  {
    id: 'clean-architecture',
    title: 'Clean Architecture',
    description: 'Modular, scalable code',
  },
  {
    id: 'ip-ownership',
    title: '100% IP Ownership',
    description: 'Full code & design handover',
  },
  {
    id: 'clear-communication',
    title: 'Clear Communication',
    description: 'Direct developer access',
  },
]

export const serviceCategories = [
  { id: 'all', label: 'All' },
  { id: 'development', label: 'Development' },
  { id: 'design', label: 'Design' },
  { id: 'business', label: 'Business' },
  { id: 'ai', label: 'AI' },
  { id: 'marketing', label: 'Marketing' },
]

export const servicesList = [
  {
    id: 'ui-ux-design',
    category: 'design',
    title: 'UI/UX Design',
    badge: 'Design First',
    turnaround: '3-5 Days',
    description: 'High-converting design systems & interactive prototypes.',
    techStack: ['Figma', 'Protopie', 'Design Tokens', 'Tailwind'],
    highlights: [
      'User Research & Wireframing',
      'Figma Component Design System',
      'Interactive High-Fidelity Prototypes',
      'Mobile-First Responsive Layouts',
      'Developer-Ready Handoff',
    ],
    packageOutput: 'Figma Source Files + Interactive Prototype + Style Guide',
    workflow: [
      'Discovery & Brand Alignment',
      'Wireframing & Information Architecture',
      'Visual Design & Design System',
      'Interactive Prototyping & Usability Review',
      'Full Asset Export & Dev Handoff',
    ],
    ctaLabel: 'Start This Project',
  },
  {
    id: 'frontend-development',
    category: 'development',
    title: 'Frontend Development',
    badge: 'Popular',
    turnaround: '5-7 Days',
    description: 'Blazing fast, animated, and pixel-perfect web experiences.',
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
    highlights: [
      'Modern Single Page & Multi-Page Apps',
      'Smooth 60fps Micro-interactions & Animations',
      'Mobile-First & 100% Cross-Browser Support',
      'Core Web Vitals & 95+ PageSpeed Optimization',
      'REST & GraphQL API Integration',
    ],
    packageOutput: 'Clean Modular Source Code + Live Deployment + Docs',
    workflow: [
      'UI Architecture & Component Setup',
      'Interactive Views & State Management',
      'API Hooks & Data Integration',
      'Cross-Device Polish & Speed Tuning',
      'Production Deployment',
    ],
    ctaLabel: 'Start This Project',
  },
  {
    id: 'backend-database-systems',
    category: 'development',
    title: 'Backend & Database Systems',
    badge: 'Core Tech',
    turnaround: '5-7 Days',
    description: 'Scalable APIs, resilient database architecture, and security.',
    techStack: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
    highlights: [
      'RESTful & GraphQL API Architecture',
      'Relational & NoSQL Schema Design',
      'JWT Auth, OAuth & Role-Based Access Control',
      'Caching, Rate Limiting & Query Optimization',
      'Automated Database Backups & Migration Pipelines',
    ],
    packageOutput: 'Tested Backend API + OpenAPI/Swagger Docs + DB Schema',
    workflow: [
      'Data Modeling & Schema Architecture',
      'API Endpoint & Business Logic Creation',
      'Authentication & Security Hardening',
      'Stress Testing & Caching',
      'Cloud Provisioning & Live Deployment',
    ],
    ctaLabel: 'Start This Project',
  },
  {
    id: 'mobile-app-development',
    category: 'development',
    title: 'Mobile App Development',
    badge: 'High Impact',
    turnaround: '7-14 Days',
    description: 'Cross-platform iOS and Android apps with native feel.',
    techStack: ['React Native', 'Flutter', 'Expo', 'Firebase', 'Native APIs'],
    highlights: [
      'Universal iOS & Android Single Codebase',
      'Push Notifications & Offline Data Caching',
      'Hardware Access (Camera, Biometrics, GPS)',
      'Smooth 60fps Native Gestures & Transitions',
      'App Store & Play Store Ready Builds',
    ],
    packageOutput: 'Production APK/IPA Builds + Source Repository + Setup Guide',
    workflow: [
      'App Architecture & UI Prototyping',
      'Core Feature Implementation',
      'Native Module & Push Integration',
      'Multi-Device Emulation & Device Testing',
      'Store Submission Preparation',
    ],
    ctaLabel: 'Start This Project',
  },
  {
    id: 'full-stack-cloud-deployment',
    category: 'development',
    title: 'Full Stack & Cloud Deployment',
    badge: 'Full Suite',
    turnaround: '7-10 Days',
    description: 'End-to-end turnkey platforms built from scratch to launch.',
    techStack: ['React/Next.js', 'Node.js', 'PostgreSQL', 'AWS/Vercel', 'CI/CD'],
    highlights: [
      'Complete Unified Web Application Architecture',
      'Automated CI/CD Deployment Pipelines',
      'Custom Domain, SSL & Cloudflare CDN Setup',
      'Cloud Hosting (AWS, Vercel, Supabase)',
      'Full Monitoring, Analytics & Error Logging',
    ],
    packageOutput: 'Turnkey Live Application + Full Admin Privileges & Docs',
    workflow: [
      'Full System Architecture & Roadmap',
      'Simultaneous Frontend & Backend Sprints',
      'End-to-End Integration & Security Audit',
      'Staging Deployment & QA Validation',
      'Production Launch & Post-Launch Handover',
    ],
    ctaLabel: 'Start This Project',
  },
  {
    id: 'ecommerce-payment-engines',
    category: 'business',
    title: 'E-Commerce & Payment Engines',
    badge: 'Revenue Focused',
    turnaround: '5-7 Days',
    description: 'High-converting online stores with bulletproof checkout.',
    techStack: ['Stripe', 'Razorpay', 'Next.js', 'Shopify/Custom', 'Tailwind'],
    highlights: [
      'Seamless Checkout & Multi-Currency Gateways',
      'Catalog, Inventory & Variant Management',
      'Customer Order Tracking & Email Receipts',
      'Discount Coupons & Upsell Recommendation Logic',
      'Mobile-Optimized 1-Click Purchase Experience',
    ],
    packageOutput: 'Ready-to-Sell Online Store + Gateway Integration + Training',
    workflow: [
      'Product Schema & Catalog Blueprint',
      'Storefront UI & Cart Flow Engineering',
      'Payment Gateway & Webhook Integration',
      'Order Lifecycle & Tax Testing',
      'Live Launch & Payment Verification',
    ],
    ctaLabel: 'Start This Project',
  },
  {
    id: 'ai-agents-smart-chatbots',
    category: 'ai',
    title: 'AI Agents & Smart Chatbots',
    badge: 'Next-Gen',
    turnaround: '3-5 Days',
    description: 'Intelligent automated customer engagement and workflows.',
    techStack: ['OpenAI / Gemini', 'LangChain', 'Vector DB', 'WhatsApp API'],
    highlights: [
      'Custom Context-Aware Knowledge Base Q&A',
      'WhatsApp & Website Embeddable Widgets',
      '24/7 Automated Lead Capture & Qualification',
      'CRM & Google Sheets Instant Sync',
      'Smart Human Agent Fallback Routing',
    ],
    packageOutput: 'Embedded Chatbot / WhatsApp Bot + Admin Control Dashboard',
    workflow: [
      'Knowledge Base Ingestion & Prompt Tuning',
      'Bot Conversational Logic & Tool Calling',
      'Platform Integration (Web / WhatsApp)',
      'Accuracy & Guardrail Testing',
      'Monitoring & Performance Tuning',
    ],
    ctaLabel: 'Start This Project',
  },
  {
    id: 'seo-organic-growth',
    category: 'marketing',
    title: 'SEO & Organic Growth',
    badge: 'Growth Engine',
    turnaround: '3-5 Days',
    description: 'Rank higher on Google with technical SEO and structured data.',
    techStack: ['Schema.org', 'Google Search Console', 'Ahrefs', 'Next SEO'],
    highlights: [
      'Technical SEO Audit & Speed Fixes',
      'Rich Snippets & JSON-LD Structured Data',
      'Keyword Research & High-Intent Page Targeting',
      'Google Search Console & Analytics Setup',
      'Local GEO Ranking & Google Business Optimization',
    ],
    packageOutput: 'Audit Report + On-Page Implementation + Actionable Roadmap',
    workflow: [
      'Deep Technical SEO & Crawl Audit',
      'Keyword Strategy & Content Architecture',
      'Meta Tags, Schema & Canonical Fixes',
      'Sitemap & Indexing Submission',
      'Ranking Baseline & Performance Dashboard',
    ],
    ctaLabel: 'Start This Project',
  },
]

export const deliveryProcess = {
  eyebrow: 'HOW WE EXECUTE',
  headline: 'Our 5-Step Rapid Delivery Method',
  subtitle:
    'From initial brief to production launch with absolute precision, daily clarity, and zero stress.',
  steps: [
    {
      step: '01',
      title: 'Discovery & Scope',
      description:
        'We align on your product vision, define must-have features, and create a locked 7-day or sprint delivery roadmap.',
    },
    {
      step: '02',
      title: 'Architecture & UI Design',
      description:
        'Crafting responsive layouts, interactive components, and database schemas with crystal-clear visual hierarchy.',
    },
    {
      step: '03',
      title: 'Agile Development',
      description:
        'Writing high-performance, modular code backed by automated testing and continuous preview staging links.',
    },
    {
      step: '04',
      title: 'QA & Optimization',
      description:
        'Rigorous cross-device testing, lighthouse speed tuning, SSL security, and payment/database stress testing.',
    },
    {
      step: '05',
      title: 'Launch & Handover',
      description:
        'Deploying to production, configuring custom domains, and handing over 100% IP code ownership with complete docs.',
    },
  ],
}

export const faqCategories = [
  'All',
  'Process & Speed',
  'Tech & Ownership',
  'Pricing & Support',
]

export const faqs = [
  {
    id: 'faq-speed',
    category: 'Process & Speed',
    question: 'How fast can you build and launch my project?',
    answer:
      'We specialize in rapid, structured 4-Week Delivery Sprints from kickoff to live production deployment. Week 1 is dedicated to Strategy & UX Architecture, Week 2 to High-Fidelity UI & Core Backend, Week 3 to Full Integration & APIs, and Week 4 to QA, Lighthouse Optimization, and Production Launch. For focused deliverables like an MVP prototype or landing page, turnaround is typically 3 to 7 days.',
    pills: ['Structured 4-Week Sprints', '3-7 Day Fast-Track MVPs', 'Weekly Staging Demos'],
  },
  {
    id: 'faq-communication',
    category: 'Process & Speed',
    question: 'What is your communication and sprint management workflow?',
    answer:
      'We eliminate bloated agency bureaucracy. You communicate directly with our technical founders and lead engineers via a dedicated WhatsApp/Slack channel and receive weekly interactive staging preview links. You always know exactly what is built, what is next, and when milestones go live.',
    pills: ['Direct Lead Engineer Access', 'Weekly Live Staging Previews', 'Zero Middlemen'],
  },
  {
    id: 'faq-tech',
    category: 'Tech & Ownership',
    question: 'What technologies and frameworks does Fluxurious Tech use?',
    answer:
      'We build with modern, enterprise-grade frameworks tuned for sub-second speeds and 95+ Google PageSpeed scores. Our core stack includes React, Next.js, TypeScript, Tailwind CSS, Framer Motion, Node.js, Express, Python, PostgreSQL, MongoDB, Redis, and Flutter for cross-platform iOS & Android mobile apps.',
    pills: ['React & Next.js Ecosystem', 'TypeScript Type-Safety', 'Scalable Cloud Architectures'],
  },
  {
    id: 'faq-ownership',
    category: 'Tech & Ownership',
    question: 'Do I retain 100% ownership of the source code and assets?',
    answer:
      'Yes, 100%. Upon project milestone completion, you receive complete intellectual property ownership. This includes the full GitHub repository, interactive Figma UI design systems, database schemas, and documentation. No vendor lock-in, no hidden IP licensing fees ever.',
    pills: ['Full GitHub Repo Handover', 'Complete Figma Design Tokens', 'Zero Vendor Lock-in'],
  },
  {
    id: 'faq-integrations',
    category: 'Tech & Ownership',
    question: 'Can you integrate with our existing software, APIs, and databases?',
    answer:
      'Absolutely. We architect custom solutions that connect seamlessly to your existing infrastructure. Whether you need Stripe/Razorpay payment gateways, HubSpot/Salesforce CRM sync, custom REST/GraphQL APIs, OpenAI/LLM models, or third-party webhooks, we ensure flawless interoperability.',
    pills: ['Payment Gateways & CRMs', 'Custom REST & GraphQL Endpoints', 'AI & Cloud Service Hooks'],
  },
  {
    id: 'faq-pricing',
    category: 'Pricing & Support',
    question: 'How does your pricing work, and are there hidden costs?',
    answer:
      'We believe in 100% transparent, flat-fee pricing. Our Starter Sprint begins at $2,499 for rapid web MVPs, and our Pro Full-Stack tier is $4,999 for complete custom web platforms with dedicated backend architecture. All scope deliverables are locked prior to kickoff with zero surprise invoices.',
    pills: ['Flat-Fee Milestone Billing', 'Zero Hidden Retainer Bloat', 'Scope Locked Upfront'],
  },
  {
    id: 'faq-warranty',
    category: 'Pricing & Support',
    question: 'What happens after launch? Do you provide warranty and support?',
    answer:
      'Every project includes a comprehensive 30-day post-launch warranty covering bug fixes, performance monitoring, and team onboarding at zero extra charge. After the warranty period, we offer flexible maintenance sprints and continuous feature development as your business scales.',
    pills: ['30-Day Full Bug Warranty', 'Post-Launch Performance Monitoring', 'Flexible Growth Sprints'],
  },
  {
    id: 'faq-start',
    category: 'Process & Speed',
    question: 'How do we get started with Fluxurious Tech?',
    answer:
      'Getting started takes under 24 hours. Send us a message via our Contact form or directly on WhatsApp (+91 8591903004). We will schedule a focused 20-minute Technical Discovery call, prepare a locked-scope milestone roadmap, and begin sprint development within 48 hours.',
    pills: ['< 24hr Rapid Response', '20-Min Technical Discovery', 'Kickoff Within 48 Hours'],
  },
]

export const servicesBottomCta = {
  eyebrow: 'STILL HAVE QUESTIONS?',
  headline: 'Speak directly with our technical team',
  description:
    'Get immediate clarity on your project scope, architecture, or custom requirements without any sales pressure.',
  whatsappLabel: 'Chat on WhatsApp',
  contactLabel: 'Book Discovery Call',
  contactHref: 'https://www.fluxurioustech.com/contact',
}
