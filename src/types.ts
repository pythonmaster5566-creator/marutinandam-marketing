export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  details: string[];
  iconName: string;
  category: "SEO" | "Advertising" | "Social" | "Development" | "Creative" | "Automation";
}

export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  results: {
    label: string;
    value: string;
  }[];
  liveUrl?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  challenge: string;
  strategy: string;
  execution: string;
  results: {
    roi: string;
    traffic: string;
    leads: string;
    conversion: string;
  };
  testimonial: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
  image: string;
}

export interface PricingPlan {
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: {
    text: string;
    included: boolean;
  }[];
  isPopular?: boolean;
  badge?: string;
  ctaText: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatarUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  content: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
