import type { HomepageData } from '@/types/homepage';

export const fallbackHomepageData: HomepageData = {
  cmsConnected: false,
  siteSettings: {
    brandName: 'Shana Sulthan',
    brandTitle: 'Digital Marketing Strategist',
    tagline: 'Digital Marketing Strategist in Malappuram, Kerala',
    quote: 'Creativity gets attention. Strategy turns attention into growth.',
    navItems: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Work', href: '#work' },
      { label: 'Blog', href: '#blog' },
      { label: 'Contact', href: '#contact' },
    ],
    primaryCtaLabel: "Let's Work Together",
    primaryCtaHref: '#contact',
    contact: {
      heading: 'Ready to Grow Your Brand?',
      subheading:
        "Let's build a digital presence that attracts the right audience and turns attention into meaningful business growth.",
      ctaLabel: "Let's Work Together",
      email: 'info@shanasulthan.com',
      phone: '+91 70252 22247',
      whatsappUrl: 'https://wa.me/qr/UUHYOHHMV5ADJ1?s=r',
      location: 'Malappuram, Kerala',
    },
    socialLinks: [
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/shana-sulthan-4b21b7438',
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        url: 'https://wa.me/qr/UUHYOHHMV5ADJ1?s=r',
      },
      {
        platform: 'email',
        label: 'Email',
        url: 'mailto:info@shanasulthan.com',
      },
      {
        platform: 'phone',
        label: 'Call',
        url: 'tel:+917025222247',
      },
    ],
    copyrightText: '© 2026 Shana Sulthan. Digital Marketing Strategist in Malappuram, Kerala.',
  },
  hero: {
    eyebrow: "HELLO, I'M SHANA SULTHAN",
    headlineLine1: "Let's Grow Your",
    headlineAccent: 'Business Digitally.',
    description:
      'I help businesses build a strong online presence through creative content, strategic social media management and result-driven digital marketing solutions.',
    primaryCtaLabel: "Let's Work Together",
    primaryCtaHref: '#contact',
    secondaryCtaLabel: 'Explore My Services',
    secondaryCtaHref: '#services',
    portraitUrl: '/images/shana-sulthan-portrait.webp',
    portraitAlt: 'Shana Sulthan — Digital Marketing Strategist in Malappuram, Kerala',
    orbitCards: [
      {
        label: 'SEO',
        subtitle: 'Search visibility & steady organic growth',
        tag: 'Search',
        icon: 'search',
      },
      {
        label: 'Social Media',
        subtitle: 'Platform-native ideas & brand presence',
        tag: 'Community',
        icon: 'share',
      },
      {
        label: 'Content',
        subtitle: 'Scroll-stopping posts & brand copy',
        tag: 'Creative',
        icon: 'pen',
      },
      {
        label: 'Strategy',
        subtitle: 'Audience intent & measurable goals',
        tag: 'Roadmap',
        icon: 'compass',
      },
      {
        label: 'Meta Ads',
        subtitle: 'Targeted Facebook & Instagram campaigns',
        tag: 'Paid Social',
        icon: 'target',
      },
      {
        label: 'Performance',
        subtitle: 'Analytics-led reach, leads & conversions',
        tag: 'Growth',
        icon: 'trending',
      },
    ],
    floatingNotes: [
      {
        title: 'Strategy Built Around You',
        caption: 'Custom campaigns designed around audience intent, not generic templates.',
        badge: 'Malappuram • Kerala',
      },
      {
        title: 'Creative + Data',
        caption: 'Creativity makes people stop and look; strategy turns attention into customers.',
        badge: 'B.Com Foundation',
      },
    ],
    rotatingBadgeText: 'DIGITAL STRATEGY • MALAPPURAM • KERALA • ',
    bottomCaption: 'Creative Strategy.\nMeasurable Growth.',
  },
  about: {
    eyebrow: 'About Shana Sulthan',
    heading: 'Turning Online Attention Into Real Customers.',
    lead: "I'm Shana Sulthan, a digital marketing strategist in Malappuram, Kerala, helping local and growing brands stand out and earn trust online.",
    paragraphs: [
      'My B.Com background gave me a practical understanding of how businesses earn and grow, and I bring that commercial lens to every campaign I plan. Whether the goal is ranking higher on Google, building a recognizable social presence, or running disciplined ad campaigns, every decision is built around measurable business outcomes.',
      'My approach rests on one belief: creativity makes people stop and look, but strategy and data make them take action. Every piece of content is planned with purpose, written to hold attention, and refined around real-world results.',
      'I work across SEO, social media marketing, content creation, content strategy, performance marketing, and Meta advertising — partnering closely with founders, local businesses, and personal brands who want focused execution.',
    ],
    portraitUrl: '/images/shana-sulthan-workspace.webp',
    portraitAlt: 'Shana Sulthan seated at her digital marketing workspace',
    pillars: [
      {
        title: 'Data-Driven Thinking',
        description:
          'Studying your market and tracking campaign performance to build smart strategies that get more value from your marketing budget.',
      },
      {
        title: 'Creative Storytelling',
        description:
          'Crafting clear visuals, compelling copy, and engaging campaigns that capture attention and build lasting emotional connection.',
      },
      {
        title: 'Growth-Focused Execution',
        description:
          'Maintaining a consistent visual look and brand voice across platforms so your audience recognizes, trusts, and returns to your brand.',
      },
    ],
    toolsHeading: 'Platforms & Tools I Work With',
    toolsDescription:
      'My workflow is powered by trusted tools that organize content, craft brand visuals, manage campaigns, and measure real performance.',
    tools: [
      { name: 'WordPress', category: 'Web & Landing Pages' },
      { name: 'Canva', category: 'Visual Content' },
      { name: 'Meta Ads', category: 'Paid Social Campaigns' },
      { name: 'Google Ads', category: 'Search & Acquisition' },
      { name: 'Google Analytics', category: 'Performance Tracking' },
    ],
  },
  services: [
    {
      id: 'seo',
      title: 'Search Engine Optimization (SEO)',
      category: 'Organic Visibility',
      description:
        'Ensure your website appears when customers actively search for your services. Through strategic keyword research, quality content, and technical optimization, I help drive steady organic traffic.',
      icon: 'search',
      highlights: ['Keyword Research', 'On-Page & Technical SEO', 'Local Search Presence'],
    },
    {
      id: 'smm',
      title: 'Social Media Marketing',
      category: 'Brand Presence',
      description:
        'Content calendars, platform-native ideas, and consistent publishing designed to build a recognizable brand presence and turn casual viewers into an engaged audience.',
      icon: 'share',
      highlights: ['Content Calendars', 'Platform-Native Ideas', 'Audience Engagement'],
    },
    {
      id: 'content-creation',
      title: 'Content Creation',
      category: 'Creative Production',
      description:
        'Scroll-stopping posts, clear brand captions, campaign creatives, and short-form video concepts crafted to hold attention and communicate your value.',
      icon: 'pen',
      highlights: ['Posts & Captions', 'Campaign Creatives', 'Short-Form Concepts'],
    },
    {
      id: 'content-strategy',
      title: 'Content Strategy',
      category: 'Editorial Planning',
      description:
        'A structured content roadmap built around audience search intent, authentic brand voice, and the business goals that matter most.',
      icon: 'compass',
      highlights: ['Audience Intent Mapping', 'Brand Voice Alignment', 'Campaign Messaging'],
    },
    {
      id: 'performance-marketing',
      title: 'Performance Marketing',
      category: 'Paid Growth',
      description:
        'Campaigns structured around reach, qualified leads, and conversions — continuously refined using real campaign data and disciplined budget allocation.',
      icon: 'trending',
      highlights: ['Lead & Conversion Funnels', 'Analytics & Reporting', 'ROI Optimization'],
    },
    {
      id: 'meta-advertising',
      title: 'Meta Advertising',
      category: 'Facebook & Instagram Ads',
      description:
        'End-to-end Facebook and Instagram ad setup, audience targeting, creative testing, and careful budget discipline to connect with high-intent buyers.',
      icon: 'megaphone',
      highlights: ['Audience Targeting', 'Creative Testing', 'Budget Discipline'],
    },
  ],
  projects: [
    {
      id: 'showcase-seo-growth',
      title: 'Local Search & Organic Visibility Blueprint',
      category: 'Search Engine Optimization',
      description:
        'CMS-ready showcase slot for client SEO engagements — combining keyword architecture, Google Business Profile structure, and search-focused landing copy. Ready to populate with published client case studies in Sanity Studio.',
      imageUrl: '/images/shana-sulthan-strategy-desk.webp',
      imageAlt: 'Shana Sulthan analyzing digital marketing strategy and SEO growth on laptop',
      deliverables: ['Keyword Strategy', 'Technical Audit', 'Local Visibility'],
      isShowcaseTemplate: true,
    },
    {
      id: 'showcase-social-brand',
      title: 'Social Media & Content Calendar System',
      category: 'Social Media & Content',
      description:
        'CMS-ready showcase slot for brand content systems — pairing platform-native Reels concepts, consistent visual storytelling, and conversion-focused captions. Manage and publish live client work directly via Sanity.',
      imageUrl: '/images/shana-sulthan-marketing-hub.webp',
      imageAlt: 'Shana Sulthan working with SEO, Social Media, Content, and Growth strategy board',
      deliverables: ['Content Calendar', 'Visual Direction', 'Caption Copywriting'],
      isShowcaseTemplate: true,
    },
    {
      id: 'showcase-meta-performance',
      title: 'Meta Ads & Landing Experience Framework',
      category: 'Performance & Meta Ads',
      description:
        'CMS-ready showcase slot for paid acquisition campaigns — structured around audience testing, clear landing page messaging, and measurable lead generation. Add real campaign links and visuals in Sanity anytime.',
      imageUrl: '/images/shana-sulthan-laptop.jpg',
      imageAlt: 'Shana Sulthan reviewing digital marketing campaign performance on laptop',
      deliverables: ['Meta Ad Creatives', 'Audience Testing', 'Conversion Tracking'],
      isShowcaseTemplate: true,
    },
  ],
  strategySteps: [
    {
      id: 'step-1',
      stepNumber: '01',
      title: 'Understand the Business',
      description:
        'Every campaign begins with your business model, commercial goals, offer positioning, and what sets your brand apart in the market.',
      focusLabel: 'Discovery & Goals',
    },
    {
      id: 'step-2',
      stepNumber: '02',
      title: 'Research the Audience',
      description:
        'Analyzing how your ideal customers search, what questions they ask, how competitors position themselves, and which platforms earn their attention.',
      focusLabel: 'Market & Intent',
    },
    {
      id: 'step-3',
      stepNumber: '03',
      title: 'Build the Strategy',
      description:
        'Creating a tailored roadmap across SEO, content, social media, and paid ads — aligned around clear priorities rather than cookie-cutter templates.',
      focusLabel: 'Custom Roadmap',
    },
    {
      id: 'step-4',
      stepNumber: '04',
      title: 'Create and Execute',
      description:
        'Producing purposeful content, optimizing web pages, publishing consistently, and launching targeted Meta and search campaigns.',
      focusLabel: 'Creative Rollout',
    },
    {
      id: 'step-5',
      stepNumber: '05',
      title: 'Measure and Improve',
      description:
        'Monitoring real analytics, testing creative angles, refining ad spend, and doubling down on what turns attention into genuine enquiries.',
      focusLabel: 'Tracking & ROI',
    },
  ],
  testimonials: [
    {
      id: 'fathima-ranna',
      name: 'Fathima Ranna',
      role: 'Digital marketing intern',
      quote:
        'Shana is an amazingly creative and dedicated digital marketing strategist. Whenever we work together on content strategies and marketing ideas, her strategic thinking and problem-solving skills really stand out. She learns new digital tools very quickly and is always ready to help others. Working with her is a great experience.',
      avatarUrl: '/images/testimonial-fathima-ranna.webp',
      avatarAlt: 'Fathima Ranna, Digital marketing intern',
    },
    {
      id: 'inshana-mujeeb-rahman',
      name: 'Inshana Mujeeb Rahman',
      role: 'Accountant',
      quote:
        'Shana is a brilliant digital marketing strategist who has a fantastic eye for digital marketing and creative strategy. Working alongside her on various assignments showed me how well she understands branding and audience engagement. She is always energetic, resourceful, and brings unique marketing ideas to the table. Highly recommend her skills.',
      avatarUrl: '/images/testimonial-inshana-rahman.webp',
      avatarAlt: 'Inshana Mujeeb Rahman, Accountant',
    },
    {
      id: 'aamina',
      name: 'Aamina',
      role: 'Digital marketer',
      quote:
        "Shana is an exceptionally skilled and dedicated digital marketing strategist. Her knowledge of content marketing, SEO, and AI tools is really impressive. She approaches every project with strong strategy and creativity. It's always a pleasure working with such a talented peer.",
      avatarUrl: '/images/testimonial-aamina.webp',
      avatarAlt: 'Aamina, Digital marketer',
    },
  ],
  blogPosts: [
    {
      id: 'post-1',
      title: 'How Digital Marketing Helps Businesses Grow in the Digital World',
      excerpt:
        'Think about the last time you needed something: a dentist, a pair of shoes, a wedding caterer. You probably picked up your phone before you asked anyone. Discover how SEO, social media, and online ads help businesses get found and earn trust.',
      publishedAt: '2026-11-16T10:25:14',
      displayDate: 'November 16, 2026',
      category: 'Digital Growth',
      url: 'https://shanasulthan.com/how-digital-marketing-helps-businesses-grow-in-the-digital-world/',
      imageUrl: '/images/digital-marketing-analytics-blog.webp',
      imageAlt: 'Digital marketing analytics dashboard and strategy notebook on desk',
    },
    {
      id: 'post-2',
      title: 'SEO vs Meta Ads: Which is Best for Scaling Your Business?',
      excerpt:
        "Short answer: they're not really competitors. They solve different problems on different timelines — learn when to invest in search visibility versus targeted Meta campaigns.",
      publishedAt: '2026-09-24T05:56:32',
      displayDate: 'September 24, 2026',
      category: 'SEO & Paid Ads',
      url: 'https://shanasulthan.com/seo-vs-meta-ads-which-is-best-for-scaling-your-business/',
      imageUrl: '/images/shana-sulthan-strategy-desk.webp',
      imageAlt: 'Digital marketing strategist comparing SEO and Meta Ads performance',
    },
    {
      id: 'post-3',
      title: 'How to Turn Social Media Followers into Paying Customers',
      excerpt:
        'You post consistently. Your follower count climbs. The likes keep coming. Yet your sales barely move. Here is how to bridge engagement and real customer enquiries.',
      publishedAt: '2026-09-24T05:44:06',
      displayDate: 'September 24, 2026',
      category: 'Social Media',
      url: 'https://shanasulthan.com/how-to-turn-social-media-followers-into-paying-customers/',
      imageUrl: '/images/shana-sulthan-marketing-hub.webp',
      imageAlt: 'Social media conversion strategy by Shana Sulthan',
    },
    {
      id: 'post-4',
      title: 'Digital Marketing Trends to Watch in 2027',
      excerpt:
        'Digital marketing is changing faster than most businesses can keep up with. Algorithms update overnight, customers switch platforms, and AI tools are reshaping content strategy.',
      publishedAt: '2026-09-22T16:56:32',
      displayDate: 'September 22, 2026',
      category: 'Strategy & Trends',
      url: 'https://shanasulthan.com/digital-marketing-trends-to-watch-in-2027/',
      imageUrl: '/images/shana-sulthan-workspace.webp',
      imageAlt: 'Digital marketing trends and planning workspace',
    },
  ],
  seo: {
    title: 'Shana Sulthan — Digital Marketing Strategist in Malappuram, Kerala',
    description:
      'Shana Sulthan is a Digital Marketing Strategist in Malappuram helping businesses grow with SEO, Social Media Marketing, Content Strategy, and Meta Advertising.',
    canonicalUrl: 'https://shanasulthan.com/',
    keywords: [
      'Digital Marketing Strategist in Malappuram',
      'Social Media Manager',
      'Social Media Marketing Services',
      'Content Writer for Brands',
      'Content Strategy',
      'SEO Services',
      'Digital Marketing Consultant',
      'Shana Sulthan',
    ],
    ogImageUrl: '/images/shana-sulthan-workspace.webp',
    ogImageAlt: 'Shana Sulthan — Digital Marketing Strategist in Malappuram',
  },
};
