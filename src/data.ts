import { ServiceItem, Project, CaseStudy, PricingPlan, Testimonial, BlogPost, FaqItem } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "seo",
    title: "Search Engine Optimization",
    description: "Conquer the first page. We design custom SEO blueprints that drive organic traffic, capture active buyers, and secure long-term market dominance.",
    iconName: "Search",
    category: "SEO",
    details: [
      "Technical SEO Audits & Core Web Vitals Optimization",
      "On-Page Content Architecture & Semantic SEO",
      "Enterprise & Global SEO Scaling",
      "Local SEO Optimization & Google Business Profile Management",
      "E-commerce SEO (Shopify, WooCommerce, Custom engines)",
      "High-Authority Backlink Acquisition & Editorial PR",
      "Deep Keyword Intelligence & Competitor Domination Audits"
    ]
  },
  {
    id: "google-ads",
    title: "Precision Google PPC Ads",
    description: "Turn clicks into clients with hyper-targeted paid advertising campaign strategies built for instant, maximum conversion rate and high ROI.",
    iconName: "TrendingUp",
    category: "Advertising",
    details: [
      "High-Intent Search Ads Strategy & Setup",
      "Interactive Dynamic Display & Remarketing Campaigns",
      "Performance Max (PMax) Automation & Optimization",
      "Google Shopping Campaign Orchestration",
      "Targeted YouTube Video Ads",
      "Strict Cost-Per-Acquisition (CPA) Reduction Tactics",
      "B2B Account-Based Marketing (ABM) Ad Funnels"
    ]
  },
  {
    id: "smm",
    title: "Social Media Dominance",
    description: "Activate social channels to build brand obsession. We craft captivating campaigns that turn scrolls into loyal brand advocates.",
    iconName: "Share2",
    category: "Social",
    details: [
      "Meta (Facebook & Instagram) Growth & Conversion Ads",
      "High-Ticket LinkedIn Lead Generation B2B Campaigns",
      "Viral Video Strategies for TikTok, Reels, & Shorts",
      "X (Twitter), Threads & Pinterest Community Nurturing",
      "Influencer Relationship Management & Brand Partnerships",
      "Detailed Content Calendars & Organic Brand Storytelling",
      "Reddit & Community Forum Stealth Engagement"
    ]
  },
  {
    id: "development",
    title: "Next-Gen Web Applications",
    description: "High-performance, futuristic interfaces that load in milliseconds. We build custom-coded, ultra-fast websites focused entirely on UX.",
    iconName: "Cpu",
    category: "Development",
    details: [
      "Custom React, Node, and Next.js Application Engineering",
      "Highly Responsive, Lightning-Fast Headless Architecture",
      "Custom E-commerce Storefronts & Stripe Gateways",
      "High-Converting, Laser-Focused Interactive Landing Pages",
      "CMS Implementation & Full Content Governance Setups",
      "Progressive Web Apps (PWAs) with Offline Capability",
      "Accessibility-First Coding (Compliance with WCAG 2.2 AA)"
    ]
  },
  {
    id: "branding",
    title: "Luxury Brand Identity",
    description: "Transform your agency or business into a legendary brand. We build visual identities, brand guidelines, and logos that commands attention.",
    iconName: "Award",
    category: "Creative",
    details: [
      "Bespoke Typography & Logo Mark Creation",
      "Complete Visual Systems & Color Theory Mapping",
      "Comprehensive Digital & Print Brand Guidelines",
      "Corporate Collateral, Stationary & Premium Brochures",
      "Product Packaging Design & Spatial Branding",
      "Brand Core Messaging, Vision, & Voice Alignment",
      "Competitive Position Overhauls & Strategic Repositioning"
    ]
  },
  {
    id: "ai-marketing",
    title: "AI-Powered Automation",
    description: "Unleash artificial intelligence. We build custom conversational chatbots, predictive lead intelligence, and automated sales engines.",
    iconName: "Zap",
    category: "Automation",
    details: [
      "Custom Server-Side AI Chatbots & Assistant Agents",
      "Predictive Analytics & Intent-Data Mining Engines",
      "Hyper-Personalized Automated Email Campaign Loops",
      "Automated LinkedIn Outreach & Lead Scrubbing",
      "AI-Generated Content Strategy & SEO Scalers",
      "Interactive WhatsApp Marketing & Customer Support Systems",
      "Predictive ROI modeling using Machine Learning"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "FinTech App Launch",
    client: "Aether Capital",
    category: "Paid Ads & SEO",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    beforeImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    description: "Designed and executed a full-funnel digital marketing launch strategy for a decentralized banking app.",
    results: [
      { label: "App Installs", value: "240K+" },
      { label: "Cost Per Install", value: "$0.85" },
      { label: "ROI Delivered", value: "412%" }
    ],
    liveUrl: "https://example.com"
  },
  {
    id: "proj-2",
    title: "E-Commerce Rebrand & SEO",
    client: "Vellum Luxury",
    category: "SEO & Branding",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    beforeImage: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=800&q=80",
    description: "Migrated a historic leather goods manufacturer to a headless CMS, establishing an organic search fortress.",
    results: [
      { label: "Organic Traffic", value: "+380%" },
      { label: "Direct Sales", value: "$1.4M" },
      { label: "Keyword Rankings", value: "Top 3" }
    ],
    liveUrl: "https://example.com"
  },
  {
    id: "proj-3",
    title: "SaaS Enterprise Leads",
    client: "CoreOS Systems",
    category: "B2B Social & PPC",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
    beforeImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    description: "Engineered hyper-targeted lead loops on LinkedIn and Google Search for an AI logistics startup.",
    results: [
      { label: "Enterprise MQLs", value: "1.2K+" },
      { label: "Cost Per Lead", value: "-45%" },
      { label: "Sales Pipeline", value: "$3.8M" }
    ],
    liveUrl: "https://example.com"
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-1",
    title: "Scaling Solis Energy: From Regional Player to Solar Giant",
    challenge: "Solis Energy wanted to generate qualified solar installation leads in an extremely saturated bidding market, facing skyrocketing Google Ads cost-per-clicks and poor-quality local leads.",
    strategy: "Maruti Nandan completely overhauled Solis's digital presence. We deployed local-intent landing pages optimized for mobile speed, paired with predictive AI lead-filtering forms. We launched dynamic Meta campaigns showcasing video-based customer success stories, layered over precision Google Search ads and high-velocity local SEO.",
    execution: "Our creative team engineered 12 high-end video ads (Reels and Shorts format). Simultaneously, our technical SEO group solved complex crawlability errors and launched 140 targeted municipal neighborhood pages, securing map pack rankings.",
    results: {
      roi: "518%",
      traffic: "+294%",
      leads: "+420%",
      conversion: "6.8%"
    },
    testimonial: {
      quote: "Maruti Nandan has done what three prior agencies failed to do. They delivered ready-to-buy customers at a cost that makes scaling effortless. Their AI marketing stack is truly futuristic.",
      author: "Rajesh Singhania",
      role: "VP of Growth",
      company: "Solis Energy"
    },
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "cs-2",
    title: "The Zenith Watch Co. Digital Revolution",
    challenge: "An ultra-luxury horology brand struggled to convert historical prestige into digital e-commerce sales. Direct-to-consumer search campaigns yielded high bounces and low user dwell-times.",
    strategy: "We engineered an interactive, immersive 3D-depth virtual brand experience using headless React. Combined with a custom editorial Content Marketing and high-authority Link Building strategy targeting affluent high-net-worth watch collectors.",
    execution: "Implemented semantic SEO strategies capturing premium product-model search queries. Programmed luxury email automation funnels triggered by browsing behavior, synchronized with targeted Instagram and YouTube commercial Ads.",
    results: {
      roi: "740%",
      traffic: "+180%",
      leads: "+310%",
      conversion: "4.2%"
    },
    testimonial: {
      quote: "The visual quality, performance, and attention to detail they delivered surpassed our requirements. Maruti Nandan respects luxury, combining pure artistic craft with hard data analytics.",
      author: "Alexandra Mercer",
      role: "Creative Director",
      company: "Zenith Horology"
    },
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    priceMonthly: 1499,
    priceYearly: 1199,
    description: "Essential growth blueprint for localized startups and ambitious businesses scaling their initial online footprint.",
    features: [
      { text: "Targeted SEO Setup & 10 Keyword Focus", included: true },
      { text: "Google & Meta Ad Management (up to $5k spend)", included: true },
      { text: "Monthly Multi-Platform Content Calendars", included: true },
      { text: "Standard Analytics & 24/7 Dashboard Reporting", included: true },
      { text: "Dedicated Account Strategist", included: true },
      { text: "Custom AI Chatbot Integration", included: false },
      { text: "Custom Interactive Landing Page Code", included: false },
      { text: "Headless Web Application & WCAG Design", included: false }
    ],
    ctaText: "Begin Campaign Setup"
  },
  {
    name: "Growth",
    priceMonthly: 2999,
    priceYearly: 2399,
    description: "Our signature tier. Designed for rapid scale-up, market capture, and multi-channel domination.",
    features: [
      { text: "Advanced Enterprise SEO & 40 Keyword Focus", included: true },
      { text: "Full Ads Automation (up to $25k monthly spend)", included: true },
      { text: "Custom Interactive High-Converting Landing Page", included: true },
      { text: "Advanced Video Ad Production (Reels & Commercials)", included: true },
      { text: "WhatsApp & Email Marketing Automation Loops", included: true },
      { text: "Custom AI Lead-Gen Chatbot Deployment", included: true },
      { text: "Weekly Performance Optimization Audits", included: true },
      { text: "Headless Web Application & WCAG Design", included: false }
    ],
    isPopular: true,
    badge: "MOST POPULAR",
    ctaText: "Unlock Scaling Protocol"
  },
  {
    name: "Professional",
    priceMonthly: 5999,
    priceYearly: 4799,
    description: "For established enterprises seeking maximum performance, custom development, and comprehensive brand domination.",
    features: [
      { text: "Total Digital Domination SEO & Unlimited Keyword Focus", included: true },
      { text: "Enterprise Paid Ad Campaigning (Unlimited Monthly Spend)", included: true },
      { text: "Exclusive Headless Web App Design (React/Node)", included: true },
      { text: "Comprehensive Branding Suite & Visual Systems", included: true },
      { text: "Advanced Machine Learning Predictive ROI Dashboards", included: true },
      { text: "Advanced AI Customer Support Bot (Multi-turn)", included: true },
      { text: "Priority Strategist Response (<1 Hour SLA)", included: true },
      { text: "Full Compliance (WCAG 2.2 AA & GDPR Security)", included: true }
    ],
    ctaText: "Acquire Brand Supremacy"
  },
  {
    name: "Enterprise",
    priceMonthly: 9999,
    priceYearly: 7999,
    description: "Bespoke corporate engagement with full-time dedicated design, development, and strategic execution teams.",
    features: [
      { text: "Full-Time Dedicated Growth Squad (5+ Specialists)", included: true },
      { text: "Bespoke Multi-National Ad Campaigns & SEO", included: true },
      { text: "Custom API & CRM Native Integrations", included: true },
      { text: "Immersive 3D/WebGL Virtual Web Engineering", included: true },
      { text: "Executive Level Growth & Boardroom Consultations", included: true },
      { text: "Dedicated Multi-turn Custom LLM Assistant", included: true },
      { text: "Unlimited Development, Creative & Copywriting Hours", included: true },
      { text: "Legal SLA & Direct CTO Hotline Access", included: true }
    ],
    badge: "BESPOKE TIER",
    ctaText: "Initiate Private Consultation"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    author: "Elena Rostov",
    role: "Director of Marketing",
    company: "Sovereign Real Estate",
    quote: "Maruti Nandan redefined what we expect from an agency. Their full-stack team didn't just tweak keywords; they completely rebuilt our sales pipeline. In 6 months, organic inquiries surged by 340%.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-2",
    author: "Vikram Malhotra",
    role: "Chief Executive Officer",
    company: "Aero Logistics",
    quote: "Their ROI calculator was spot on. We invested in the Growth plan, and we have already seen a 4.5x returns on our advertising budget. The level of engineering and transparency is unmatched.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-3",
    author: "Chloe Dubois",
    role: "Head of Product",
    company: "Lumiere Cosmetics",
    quote: "The branding system Maruti Nandan developed received instant accolades in our industry. They possess a rare blend of extreme artistic elegance with deep analytical search performance.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Unlocking SEO in the Age of generative AI Search Grounding",
    category: "SEO & AI",
    excerpt: "How the rise of conversational search engines is shifting traditional keyword structures, and how you can optimize your site to be selected.",
    date: "July 2, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Kabir Dev",
      role: "SEO Architect",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"
    },
    content: "With conversational engines answering users' queries directly, the key to survival is positioning your domain as the primary source material. We discuss technical crawl setups, structured schema mapping, and establishing semantic entity authority that search models trust."
  },
  {
    id: "blog-2",
    title: "How to Build High-Converting Paid Social Ad Funnels for 2026",
    category: "Paid Advertising",
    excerpt: "Forget generic clicks. Discover our structured multi-layered bidding protocol that captures ready-to-buy users with high purchase intent.",
    date: "June 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Tanya Verma",
      role: "PPC Strategist",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
    },
    content: "Traditional broad-match advertising is dead. This guide reveals how we combine Meta Pixel behavioral data with Google's Performance Max algorithms to achieve hyper-targeted customer acquisition loops while cutting CPA by up to 50%."
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What makes MARUTI NANDAN different from traditional agencies?",
    answer: "We are an engineering-driven agency. We merge high-end visual design with deep software engineering and custom AI models. We don't just 'run ads' or 'write blogs'—we construct customized, automated digital marketing pipelines that sync directly with your CRM to drive measurable sales pipelines.",
    category: "General"
  },
  {
    id: "faq-2",
    question: "How long does it take to see results from SEO campaigns?",
    answer: "While technical corrections and crawl fixes usually yield noticeable ranking improvements in 30 days, sustainable, industry-dominating organic traffic scaling generally takes 3 to 6 months of active content engineering and authority acquisition.",
    category: "SEO"
  },
  {
    id: "faq-3",
    question: "Do you integrate with our existing CRMs and sales software?",
    answer: "Yes, fully. Our engineering team builds secure, native integrations connecting web lead capture systems directly into platforms like Salesforce, HubSpot, Zoho, ActiveCampaign, and custom SQL databases.",
    category: "Technical"
  },
  {
    id: "faq-4",
    question: "Can we switch plans or customize feature requirements?",
    answer: "Absolutely. All Maruti Nandan agreements are designed with full scalability in mind. You can expand services, add specialized design requests, or shift ad-spend scopes with a simple 30-day notice.",
    category: "General"
  }
];
