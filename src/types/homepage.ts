export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: 'linkedin' | 'whatsapp' | 'instagram' | 'facebook' | 'email' | 'phone' | 'website';
  label: string;
  url: string;
}

export interface ContactDetails {
  heading: string;
  subheading: string;
  ctaLabel: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  location: string;
}

export interface SiteSettings {
  brandName: string;
  brandTitle: string;
  tagline: string;
  quote: string;
  navItems: NavItem[];
  primaryCtaLabel: string;
  primaryCtaHref: string;
  contact: ContactDetails;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface OrbitCardItem {
  label: string;
  subtitle: string;
  tag: string;
  icon: 'search' | 'share' | 'pen' | 'compass' | 'trending' | 'target';
}

export interface FloatingNoteItem {
  title: string;
  caption: string;
  badge: string;
}

export interface HeroSectionData {
  eyebrow: string;
  headlineLine1: string;
  headlineAccent: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  portraitUrl: string;
  portraitAlt: string;
  orbitCards: OrbitCardItem[];
  floatingNotes: FloatingNoteItem[];
  rotatingBadgeText: string;
  bottomCaption: string;
}

export interface CorePillar {
  title: string;
  description: string;
}

export interface ToolItem {
  name: string;
  category: string;
}

export interface AboutSectionData {
  eyebrow: string;
  heading: string;
  lead: string;
  paragraphs: string[];
  portraitUrl: string;
  portraitAlt: string;
  pillars: CorePillar[];
  toolsHeading: string;
  toolsDescription: string;
  tools: ToolItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: 'search' | 'share' | 'pen' | 'compass' | 'trending' | 'megaphone';
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl?: string;
  imageAlt: string;
  projectUrl?: string;
  deliverables: string[];
  isShowcaseTemplate?: boolean;
}

export interface StrategyStepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  focusLabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatarUrl: string;
  avatarAlt: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  displayDate: string;
  category: string;
  url: string;
  imageUrl: string;
  imageAlt: string;
}

export interface SeoSettingsData {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords: string[];
  ogImageUrl: string;
  ogImageAlt: string;
}

export interface HomepageData {
  siteSettings: SiteSettings;
  hero: HeroSectionData;
  about: AboutSectionData;
  services: ServiceItem[];
  projects: ProjectItem[];
  strategySteps: StrategyStepItem[];
  testimonials: TestimonialItem[];
  blogPosts: BlogPostItem[];
  seo: SeoSettingsData;
  cmsConnected: boolean;
}
