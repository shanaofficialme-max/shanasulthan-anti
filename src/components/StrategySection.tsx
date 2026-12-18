import React from 'react';
import type { StrategyStepItem } from '@/types/homepage';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';

interface StrategySectionProps {
  steps: StrategyStepItem[];
}

export function StrategySection({ steps }: StrategySectionProps) {
  return (
    <RevealSection
      id="strategy"
      ariaLabelledBy="strategy-heading"
      className="relative border-t border-white/8 bg-[#07152E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="My Strategy & Approach"
          heading="A Clear Five-Step Process From Attention to Customers."
          headingId="strategy-heading"
          description="No cookie-cutter templates. Every engagement follows a structured workflow designed to connect your brand with the right audience and refine performance with real data."
          align="center"
        />

        <div className="relative mt-14">
          {/* Desktop connecting hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-9 hidden h-px bg-gradient-to-r from-transparent via-[#3987F7]/45 to-transparent lg:block"
          />

          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((step) => (
              <li
                key={step.id}
                className="machined-card flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#78B7FF]/30 bg-[#102748] font-mono text-sm font-semibold text-[#78B7FF] shadow-[0_0_24px_-8px_rgba(57,135,247,0.7)]">
                      {step.stepNumber}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#AAB8CC]">
                      {step.focusLabel}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#F5F7FC]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#AAB8CC]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </RevealSection>
  );
}
