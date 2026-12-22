import React from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  CalendarDays,
  FolderKanban,
  Search,
  Target,
} from 'lucide-react';
import type { ProjectItem } from '@/types/homepage';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

function FrameworkVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0D2347] via-[#081733] to-[#07152E] p-5 pb-14"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#78B7FF]/30 bg-[#102748] text-[#78B7FF]">
            <Search className="h-4 w-4" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#AAB8CC]">
            Search Architecture
          </span>
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#07152E]/80 px-3.5 py-2">
            <span className="text-xs text-[#F5F7FC]">Keyword &amp; Intent Map</span>
            <span className="h-2 w-12 rounded-full bg-[#3987F7]/70" />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#07152E]/80 px-3.5 py-2">
            <span className="text-xs text-[#F5F7FC]">On-Page &amp; Local SEO</span>
            <span className="h-2 w-16 rounded-full bg-[#78B7FF]/75" />
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0D2347] via-[#081733] to-[#07152E] p-5 pb-14"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#78B7FF]/30 bg-[#102748] text-[#78B7FF]">
            <CalendarDays className="h-4 w-4" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#AAB8CC]">
            Editorial System
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Reels', 'Carousel', 'Copy'].map((pillar) => (
            <div
              key={pillar}
              className="rounded-xl border border-white/10 bg-[#07152E]/80 p-3 text-center"
            >
              <div className="mx-auto h-1.5 w-8 rounded-full bg-[#78B7FF]/70" />
              <p className="mt-2 text-[11px] font-medium text-[#F5F7FC]">{pillar}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0D2347] via-[#081733] to-[#07152E] p-5 pb-14"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#78B7FF]/30 bg-[#102748] text-[#78B7FF]">
          <Target className="h-4 w-4" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#AAB8CC]">
          Campaign Funnel
        </span>
      </div>
      <div className="flex items-end gap-2 pt-2">
        <div className="h-8 flex-1 rounded-lg border border-white/10 bg-[#102748]/80" />
        <div className="h-12 flex-1 rounded-lg border border-[#78B7FF]/25 bg-[#1D62D6]/30" />
        <div className="h-16 flex-1 rounded-lg border border-[#78B7FF]/40 bg-[#3987F7]/40" />
      </div>
    </div>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <RevealSection
      id="work"
      ariaLabelledBy="work-heading"
      className="relative border-t border-white/8 bg-[#0B1D3A]/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Work & Capabilities"
            heading="Strategic Frameworks & Selected Showcase."
            headingId="work-heading"
            description="A transparent look at how strategy, content systems, and campaign architecture come together — managed cleanly through Sanity CMS."
          />
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/12 bg-[#07152E]/80 px-4 py-2 font-mono text-xs text-[#AAB8CC] md:self-auto">
            <FolderKanban className="h-3.5 w-3.5 text-[#78B7FF]" aria-hidden="true" />
            <span>CMS-Ready Portfolio Showcase</span>
          </span>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="machined-card group flex flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#07152E]">
                {project.imageUrl ? (
                  <>
                    <Image
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1D3A] via-[#0B1D3A]/20 to-transparent"
                    />
                  </>
                ) : (
                  <FrameworkVisual index={index % 3} />
                )}
                <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-[#07152E]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#78B7FF] backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#F5F7FC]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#AAB8CC]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  {project.deliverables.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.deliverables.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-[#07152E]/75 px-2.5 py-1 text-[11px] text-[#AAB8CC]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.projectUrl ? (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#78B7FF] transition-colors hover:text-[#F5F7FC]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#78B7FF] transition-colors hover:text-[#F5F7FC]"
                    >
                      <span>Request a Custom Plan</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
