import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  headingId: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  heading,
  headingId,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#78B7FF]/25 bg-[#0B1D3A]/85 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#78B7FF] ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#3987F7]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className="mt-4 font-display text-3xl leading-[1.1] tracking-[-0.02em] text-[#F5F7FC] sm:text-4xl lg:text-[2.85rem]"
      >
        {heading}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#AAB8CC] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
