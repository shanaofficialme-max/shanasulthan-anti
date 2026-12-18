import type { Metadata } from 'next';
import { AboutSection } from '@/components/AboutSection';
import { BlogSection } from '@/components/BlogSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { OrbitHero } from '@/components/OrbitHero';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ServicesSection } from '@/components/ServicesSection';
import { StrategySection } from '@/components/StrategySection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { getHomepageData } from '@/sanity/lib/getHomepageData';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seo, siteSettings } = await getHomepageData();

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: seo.canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: seo.canonicalUrl,
      siteName: siteSettings.brandName,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: seo.ogImageUrl,
          width: 1024,
          height: 683,
          alt: seo.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [seo.ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function HomePage() {
  const data = await getHomepageData();
  const siteUrl = data.seo.canonicalUrl || 'https://shanasulthan.com/';
  const linkedinUrl =
    data.siteSettings.socialLinks.find((s) => s.platform === 'linkedin')?.url ||
    'https://www.linkedin.com/in/shana-sulthan-4b21b7438';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}#website`,
        url: siteUrl,
        name: data.siteSettings.brandName,
        description: data.seo.description,
        inLanguage: 'en-US',
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}#person`,
        name: data.siteSettings.brandName,
        jobTitle: data.siteSettings.brandTitle,
        description: data.seo.description,
        url: siteUrl,
        email: data.siteSettings.contact.email,
        telephone: data.siteSettings.contact.phone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Malappuram',
          addressRegion: 'Kerala',
          addressCountry: 'IN',
        },
        sameAs: [linkedinUrl],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteUrl}#service`,
        name: `${data.siteSettings.brandName} — ${data.siteSettings.brandTitle}`,
        url: siteUrl,
        provider: { '@id': `${siteUrl}#person` },
        areaServed: {
          '@type': 'Place',
          name: 'Malappuram, Kerala, India',
        },
        serviceType: data.services.map((s) => s.title),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar
        brandName={data.siteSettings.brandName}
        brandTitle={data.siteSettings.brandTitle}
        navItems={data.siteSettings.navItems}
        ctaLabel={data.siteSettings.primaryCtaLabel}
        ctaHref={data.siteSettings.primaryCtaHref}
      />

      <main id="main-content" className="overflow-x-hidden">
        <OrbitHero data={data.hero} />
        <AboutSection data={data.about} />
        <ServicesSection services={data.services} />
        <ProjectsSection projects={data.projects} />
        <StrategySection steps={data.strategySteps} />
        <TestimonialsSection testimonials={data.testimonials} />
        <BlogSection posts={data.blogPosts} />
        <ContactSection
          contact={data.siteSettings.contact}
          socialLinks={data.siteSettings.socialLinks}
        />
      </main>

      <Footer settings={data.siteSettings} />
    </>
  );
}
