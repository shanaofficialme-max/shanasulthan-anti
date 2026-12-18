import { groq } from 'next-sanity';

export const homepageQuery = groq`{
  "siteSettings": *[_type == "siteSettings"][0]{
    brandName,
    brandTitle,
    tagline,
    quote,
    navItems[]{ label, href },
    primaryCtaLabel,
    primaryCtaHref,
    contactHeading,
    contactSubheading,
    contactCtaLabel,
    email,
    phone,
    whatsappUrl,
    location,
    socialLinks[]{ platform, label, url },
    copyrightText
  },
  "hero": *[_type == "heroSection"][0]{
    eyebrow,
    headlineLine1,
    headlineAccent,
    description,
    primaryCtaLabel,
    primaryCtaHref,
    secondaryCtaLabel,
    secondaryCtaHref,
    portrait,
    "portraitAlt": portrait.alt,
    orbitCards[]{ label, subtitle, tag, icon },
    floatingNotes[]{ title, caption, badge },
    rotatingBadgeText,
    bottomCaption
  },
  "about": *[_type == "aboutSection"][0]{
    eyebrow,
    heading,
    lead,
    paragraphs,
    portrait,
    "portraitAlt": portrait.alt,
    pillars[]{ title, description },
    toolsHeading,
    toolsDescription,
    tools[]{ name, category }
  },
  "services": *[_type == "service"] | order(order asc, _createdAt asc){
    "id": _id,
    title,
    category,
    description,
    icon,
    highlights
  },
  "projects": *[_type == "project" && featured != false] | order(order asc, _createdAt asc){
    "id": _id,
    title,
    category,
    description,
    image,
    "imageAlt": image.alt,
    projectUrl,
    deliverables
  },
  "strategySteps": *[_type == "strategyStep"] | order(order asc, stepNumber asc){
    "id": _id,
    stepNumber,
    title,
    description,
    focusLabel
  },
  "testimonials": *[_type == "testimonial"] | order(order asc, _createdAt asc){
    "id": _id,
    name,
    role,
    quote,
    avatar,
    "avatarAlt": avatar.alt
  },
  "blogPosts": *[_type == "blogPost" && featured != false] | order(order asc, publishedAt desc)[0...4]{
    "id": _id,
    title,
    excerpt,
    publishedAt,
    displayDate,
    category,
    url,
    coverImage,
    "imageAlt": coverImage.alt
  },
  "seo": *[_type == "seoSettings"][0]{
    title,
    description,
    canonicalUrl,
    keywords,
    ogImage,
    "ogImageAlt": ogImage.alt
  }
}`;
