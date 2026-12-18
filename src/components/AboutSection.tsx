import React from 'react';
import Image from 'next/image';
import { BarChart3, Layers, Sparkles, Wrench } from 'lucide-react';
import type { AboutSectionData } from '@/types/homepage';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';

interface AboutSectionProps {
  data: AboutSectionData;
}

const pillarIcons = [BarChart3, Sparkles, Layers];

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <RevealSection
      id="about"
      ariaLabelledBy="about-heading"
      className="relative border-t border-white/8 bg-[#0B1D3A]/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Bio Copy & Core Pillars (first in DOM for proper h2 -> h3 order and mobile UX) */}
          <div className="lg:order-2 lg:col-span-7">
            <SectionHeader
              eyebrow={data.eyebrow}
              heading={data.heading}
              headingId="about-heading"
              description={data.lead}
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#AAB8CC]">
              {data.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {data.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <div
                    key={pillar.title}
                    className="machined-card rounded-2xl p-5"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#3987F7]/18 text-[#78B7FF] ring-1 ring-[#78B7FF]/25">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-[#F5F7FC]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#AAB8CC]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Portrait & Studio Frame */}
          <div className="lg:order-1 lg:col-span-5">
            <div className="machined-card overflow-hidden rounded-3xl p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#07152E]">
                <Image
                  src={data.portraitUrl}
                  alt={data.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07152E]/80 via-transparent to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-white/15 bg-[#07152E]/80 px-4 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-xs font-semibold text-[#F5F7FC]">Shana Sulthan</p>
                    <p className="text-[11px] text-[#AAB8CC]">Malappuram, Kerala</p>
                  </div>
                  <span className="rounded-full bg-[#3987F7]/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#78B7FF]">
                    B.Com • Strategist
                  </span>
                </div>
              </div>
            </div>

            {/* Tools & Platforms */}
            <div className="machined-card mt-6 rounded-2xl p-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#3987F7]/20 text-[#78B7FF]">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F5F7FC]">
                  {data.toolsHeading}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#AAB8CC]">
                {data.toolsDescription}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.tools.map((tool) => (
                  <span
                    key={tool.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#07152E]/80 px-3 py-1.5 text-xs font-medium text-[#F5F7FC]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#78B7FF]" aria-hidden="true" />
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
