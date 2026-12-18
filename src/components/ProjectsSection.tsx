import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import type { ProjectItem } from '@/types/homepage';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';

interface ProjectsSectionProps {
  projects: ProjectItem[];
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
          {projects.map((project) => (
            <article
              key={project.id}
              className="machined-card group flex flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07152E]">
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
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#07152E]/85 px-3 py-1 font-mono text-[11px] font-medium text-[#78B7FF] backdrop-blur-md">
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
