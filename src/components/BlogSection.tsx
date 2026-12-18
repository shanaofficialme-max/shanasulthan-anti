import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Calendar } from 'lucide-react';
import type { BlogPostItem } from '@/types/homepage';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';

interface BlogSectionProps {
  posts: BlogPostItem[];
}

export function BlogSection({ posts }: BlogSectionProps) {
  return (
    <RevealSection
      id="blog"
      ariaLabelledBy="blog-heading"
      className="relative border-t border-white/8 bg-[#07152E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Insights & Blog"
            heading="Latest Articles on Digital Strategy & Growth."
            headingId="blog-heading"
            description="Practical perspectives on SEO, Meta Ads, social media conversion, and digital marketing trends."
          />
          <a
            href="https://shanasulthan.com/blog/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-[#F5F7FC] transition-colors hover:border-[#78B7FF]/45 hover:text-[#78B7FF] md:self-auto"
          >
            <span>Visit Full Blog</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.id}
              className="machined-card group flex flex-col overflow-hidden rounded-3xl sm:flex-row"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0B1D3A] sm:aspect-auto sm:w-44 md:w-48">
                <Image
                  src={post.imageUrl}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 192px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/60 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#AAB8CC]">
                    <span className="rounded-full bg-[#3987F7]/18 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#78B7FF]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#78B7FF]" aria-hidden="true" />
                      <time dateTime={post.publishedAt}>{post.displayDate}</time>
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug text-[#F5F7FC] transition-colors group-hover:text-[#78B7FF]">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-visible:outline-none"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#AAB8CC]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-2">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#78B7FF] transition-colors hover:text-[#F5F7FC]"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
