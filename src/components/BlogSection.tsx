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

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.id}
              className="machined-card group flex flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0B1D3A]">
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full w-full focus-visible:outline-none"
                >
                  <span className="sr-only">Read {post.title}</span>
                  <Image
                    src={post.imageUrl}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/75 via-transparent to-transparent"
                />
                <span className="pointer-events-none absolute bottom-3.5 left-4 rounded-full border border-white/15 bg-[#07152E]/85 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#78B7FF] backdrop-blur-md">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#AAB8CC]">
                    <Calendar className="h-3.5 w-3.5 text-[#78B7FF]" aria-hidden="true" />
                    <time dateTime={post.publishedAt}>{post.displayDate}</time>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold leading-snug text-[#F5F7FC] transition-colors group-hover:text-[#78B7FF]">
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

                <div className="mt-5 border-t border-white/10 pt-4">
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
