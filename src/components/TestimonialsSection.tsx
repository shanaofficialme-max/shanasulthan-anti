import React from 'react';
import Image from 'next/image';
import { Quote } from 'lucide-react';
import type { TestimonialItem } from '@/types/homepage';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <RevealSection
      id="testimonials"
      ariaLabelledBy="testimonials-heading"
      className="relative border-t border-white/8 bg-[#0B1D3A]/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Testimonials"
          heading="What Colleagues & Collaborators Say."
          headingId="testimonials-heading"
          description="Feedback from peers and collaborators who have worked closely with Shana across content, branding, and digital strategy."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="machined-card flex flex-col justify-between rounded-3xl p-7"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#3987F7]/15 text-[#78B7FF] ring-1 ring-[#78B7FF]/25">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                </span>
                <blockquote className="mt-5 text-sm leading-relaxed text-[#F5F7FC]/90 sm:text-[15px]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-white/10 pt-5">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/20 bg-[#07152E]">
                  <Image
                    src={item.avatarUrl}
                    alt={item.avatarAlt}
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F7FC]">{item.name}</p>
                  <p className="text-xs text-[#AAB8CC]">{item.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
