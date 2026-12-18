import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://shanasulthan.com').replace(
    /\/$/,
    '',
  );

  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];
}
