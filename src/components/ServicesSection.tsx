import React from 'react';
import {
  ArrowUpRight,
  Compass,
  Megaphone,
  PenTool,
  Search,
  Share2,
  TrendingUp,
} from 'lucide-react';
import type { ServiceItem } from '@/types/homepage';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';

interface ServicesSectionProps {
  services: ServiceItem[];
}

const serviceIconMap: Record<
  ServiceItem['icon'],
  React.ComponentType<{ className?: string }>
> = {
  search: Search,
  share: Share2,
  pen: PenTool,
  compass: Compass,
  trending: TrendingUp,
  megaphone: Megaphone,
};

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <RevealSection
      id="services"
      ariaLabelledBy="services-heading"
      className="relative border-t border-white/8 bg-[#07152E] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(57,135,247,0.12)_0%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Services"
            heading="Digital Marketing Services Built for Real Growth."
            headingId="services-heading"
            description="Focused execution across organic search, social presence, brand storytelling, and performance campaigns tailored to your business."
          />
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-[#F5F7FC] transition-colors hover:border-[#78B7FF]/45 hover:text-[#78B7FF] md:self-auto"
          >
            <span>Discuss Your Goals</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIconMap[service.icon] || Search;
            return (
              <article
                key={service.id}
                className="machined-card group flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#78B7FF]/25 bg-[#102748] text-[#78B7FF] transition-colors duration-300 group-hover:border-[#78B7FF]/50 group-hover:bg-[#3987F7]/20">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#AAB8CC]/80">
                      0{index + 1} · {service.category}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#F5F7FC]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#AAB8CC]">
                    {service.description}
                  </p>
                </div>

                {service.highlights.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/10 bg-[#07152E]/75 px-3 py-1 text-[11px] font-medium text-[#AAB8CC]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
