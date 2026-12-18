import React from 'react';

interface BrandMarkProps {
  name?: string;
  subtitle?: string;
  compact?: boolean;
}

export function BrandMark({
  name = 'Shana Sulthan',
  subtitle = 'Digital Marketing Strategist',
  compact = false,
}: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 group">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#0B1D3A]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-colors duration-300 group-hover:border-[#78B7FF]/45">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="h-7 w-7"
        >
          {/* Editorial S Monogram inspired by Shana's brand mark */}
          <path
            d="M25.6 13.2C25.2 10.6 22.8 9.2 19.8 9.2C16.5 9.2 14.2 11.1 14.2 13.6C14.2 16.5 17 17.7 20.4 18.8C24.2 20 26.8 21.5 26.8 24.9C26.8 28.2 23.8 30.6 19.7 30.6C16.1 30.6 13.5 28.7 13.1 25.8"
            stroke="#F5F7FC"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Orbital upward growth arrow */}
          <path
            d="M9.5 23.5C13.5 25.8 22.2 22.8 29.8 14.4"
            stroke="#78B7FF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M26.2 14.2L30.4 13.7L29.9 17.9"
            stroke="#3987F7"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col text-left leading-none">
        <span className="font-display text-xl tracking-wide text-[#F5F7FC]">
          {name}
        </span>
        {!compact && (
          <span className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#AAB8CC]">
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
