import { fallbackHomepageData } from '@/data/fallbackHomepageData';
import type {
  AboutSectionData,
  BlogPostItem,
  HeroSectionData,
  HomepageData,
  ProjectItem,
  SeoSettingsData,
  ServiceItem,
  SiteSettings,
  StrategyStepItem,
  TestimonialItem,
} from '@/types/homepage';
import { isSanityConfigured } from '../env';
import { getServerClient } from './client';
import { urlForImage } from './image';
import { homepageQuery } from './queries';

interface RawSanityHomepageResponse {
  siteSettings?: Partial<SiteSettings> & {
    contactHeading?: string;
    contactSubheading?: string;
    contactCtaLabel?: string;
    email?: string;
    phone?: string;
    whatsappUrl?: string;
    location?: string;
  };
  hero?: Omit<Partial<HeroSectionData>, 'portraitUrl'> & {
    portrait?: unknown;
  };
  about?: Omit<Partial<AboutSectionData>, 'portraitUrl'> & {
    portrait?: unknown;
  };
  services?: Array<Partial<ServiceItem>>;
  projects?: Array<Omit<Partial<ProjectItem>, 'imageUrl'> & { image?: unknown }>;
  strategySteps?: Array<Partial<StrategyStepItem>>;
  testimonials?: Array<Omit<Partial<TestimonialItem>, 'avatarUrl'> & { avatar?: unknown }>;
  blogPosts?: Array<Omit<Partial<BlogPostItem>, 'imageUrl'> & { coverImage?: unknown }>;
  seo?: Omit<Partial<SeoSettingsData>, 'ogImageUrl'> & { ogImage?: unknown };
}

function formatDate(isoDate?: string): string {
  if (!isoDate) return '';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export async function getHomepageData(): Promise<HomepageData> {
  if (!isSanityConfigured) {
    return fallbackHomepageData;
  }

  const client = getServerClient();
  if (!client) {
    return fallbackHomepageData;
  }

  try {
    const data = await client.fetch<RawSanityHomepageResponse>(
      homepageQuery,
      {},
      { next: { revalidate: 60 } },
    );

    if (!data) {
      return fallbackHomepageData;
    }

    const fb = fallbackHomepageData;

    const siteSettings: SiteSettings = {
      brandName: data.siteSettings?.brandName || fb.siteSettings.brandName,
      brandTitle: data.siteSettings?.brandTitle || fb.siteSettings.brandTitle,
      tagline: data.siteSettings?.tagline || fb.siteSettings.tagline,
      quote: data.siteSettings?.quote || fb.siteSettings.quote,
      navItems: data.siteSettings?.navItems?.length
        ? data.siteSettings.navItems
        : fb.siteSettings.navItems,
      primaryCtaLabel: data.siteSettings?.primaryCtaLabel || fb.siteSettings.primaryCtaLabel,
      primaryCtaHref: data.siteSettings?.primaryCtaHref || fb.siteSettings.primaryCtaHref,
      contact: {
        heading: data.siteSettings?.contactHeading || fb.siteSettings.contact.heading,
        subheading: data.siteSettings?.contactSubheading || fb.siteSettings.contact.subheading,
        ctaLabel: data.siteSettings?.contactCtaLabel || fb.siteSettings.contact.ctaLabel,
        email: data.siteSettings?.email || fb.siteSettings.contact.email,
        phone: data.siteSettings?.phone || fb.siteSettings.contact.phone,
        whatsappUrl: data.siteSettings?.whatsappUrl || fb.siteSettings.contact.whatsappUrl,
        location: data.siteSettings?.location || fb.siteSettings.contact.location,
      },
      socialLinks: data.siteSettings?.socialLinks?.length
        ? data.siteSettings.socialLinks
        : fb.siteSettings.socialLinks,
      copyrightText: data.siteSettings?.copyrightText || fb.siteSettings.copyrightText,
    };

    const hero: HeroSectionData = {
      eyebrow: data.hero?.eyebrow || fb.hero.eyebrow,
      headlineLine1: data.hero?.headlineLine1 || fb.hero.headlineLine1,
      headlineAccent: data.hero?.headlineAccent || fb.hero.headlineAccent,
      description: data.hero?.description || fb.hero.description,
      primaryCtaLabel: data.hero?.primaryCtaLabel || fb.hero.primaryCtaLabel,
      primaryCtaHref: data.hero?.primaryCtaHref || fb.hero.primaryCtaHref,
      secondaryCtaLabel: data.hero?.secondaryCtaLabel || fb.hero.secondaryCtaLabel,
      secondaryCtaHref: data.hero?.secondaryCtaHref || fb.hero.secondaryCtaHref,
      portraitUrl:
        urlForImage(data.hero?.portrait as Parameters<typeof urlForImage>[0]) ||
        fb.hero.portraitUrl,
      portraitAlt: data.hero?.portraitAlt || fb.hero.portraitAlt,
      orbitCards: data.hero?.orbitCards?.length ? data.hero.orbitCards : fb.hero.orbitCards,
      floatingNotes: data.hero?.floatingNotes?.length
        ? data.hero.floatingNotes
        : fb.hero.floatingNotes,
      rotatingBadgeText: data.hero?.rotatingBadgeText || fb.hero.rotatingBadgeText,
      bottomCaption: data.hero?.bottomCaption || fb.hero.bottomCaption,
    };

    const about: AboutSectionData = {
      eyebrow: data.about?.eyebrow || fb.about.eyebrow,
      heading: data.about?.heading || fb.about.heading,
      lead: data.about?.lead || fb.about.lead,
      paragraphs: data.about?.paragraphs?.length ? data.about.paragraphs : fb.about.paragraphs,
      portraitUrl:
        urlForImage(data.about?.portrait as Parameters<typeof urlForImage>[0]) ||
        fb.about.portraitUrl,
      portraitAlt: data.about?.portraitAlt || fb.about.portraitAlt,
      pillars: data.about?.pillars?.length ? data.about.pillars : fb.about.pillars,
      toolsHeading: data.about?.toolsHeading || fb.about.toolsHeading,
      toolsDescription: data.about?.toolsDescription || fb.about.toolsDescription,
      tools: data.about?.tools?.length ? data.about.tools : fb.about.tools,
    };

    const services: ServiceItem[] = data.services?.length
      ? data.services.map((item, idx) => ({
          id: item.id || `service-${idx}`,
          title: item.title || 'Digital Marketing Service',
          category: item.category || 'Strategy',
          description: item.description || '',
          icon: item.icon || 'search',
          highlights: item.highlights || [],
        }))
      : fb.services;

    const projects: ProjectItem[] = data.projects?.length
      ? data.projects.map((proj, idx) => ({
          id: proj.id || `project-${idx}`,
          title: proj.title || 'Featured Engagement',
          category: proj.category || 'Digital Marketing',
          description: proj.description || '',
          imageUrl:
            urlForImage(proj.image as Parameters<typeof urlForImage>[0]) ||
            fb.projects[idx % fb.projects.length]?.imageUrl,
          imageAlt: proj.imageAlt || proj.title || 'Project preview',
          projectUrl: proj.projectUrl,
          deliverables: proj.deliverables || [],
        }))
      : fb.projects;

    const strategySteps: StrategyStepItem[] = data.strategySteps?.length
      ? data.strategySteps.map((step, idx) => ({
          id: step.id || `step-${idx}`,
          stepNumber: step.stepNumber || `0${idx + 1}`,
          title: step.title || '',
          description: step.description || '',
          focusLabel: step.focusLabel || 'Process',
        }))
      : fb.strategySteps;

    const testimonials: TestimonialItem[] = data.testimonials?.length
      ? data.testimonials.map((t, idx) => ({
          id: t.id || `testimonial-${idx}`,
          name: t.name || 'Client',
          role: t.role || 'Partner',
          quote: t.quote || '',
          avatarUrl:
            urlForImage(t.avatar as Parameters<typeof urlForImage>[0]) ||
            fb.testimonials[idx % fb.testimonials.length].avatarUrl,
          avatarAlt: t.avatarAlt || t.name || 'Reviewer portrait',
        }))
      : fb.testimonials;

    const blogPosts: BlogPostItem[] = data.blogPosts?.length
      ? data.blogPosts.map((post, idx) => ({
          id: post.id || `post-${idx}`,
          title: post.title || '',
          excerpt: post.excerpt || '',
          publishedAt: post.publishedAt || '',
          displayDate: post.displayDate || formatDate(post.publishedAt),
          category: post.category || 'Digital Strategy',
          url: post.url || 'https://shanasulthan.com/blog/',
          imageUrl:
            urlForImage(post.coverImage as Parameters<typeof urlForImage>[0]) ||
            fb.blogPosts[idx % fb.blogPosts.length].imageUrl,
          imageAlt: post.imageAlt || post.title || 'Blog article cover',
        }))
      : fb.blogPosts;

    const seo: SeoSettingsData = {
      title: data.seo?.title || fb.seo.title,
      description: data.seo?.description || fb.seo.description,
      canonicalUrl: data.seo?.canonicalUrl || fb.seo.canonicalUrl,
      keywords: data.seo?.keywords?.length ? data.seo.keywords : fb.seo.keywords,
      ogImageUrl:
        urlForImage(data.seo?.ogImage as Parameters<typeof urlForImage>[0]) ||
        fb.seo.ogImageUrl,
      ogImageAlt: data.seo?.ogImageAlt || fb.seo.ogImageAlt,
    };

    return {
      siteSettings,
      hero,
      about,
      services,
      projects,
      strategySteps,
      testimonials,
      blogPosts,
      seo,
      cmsConnected: true,
    };
  } catch {
    return fallbackHomepageData;
  }
}
