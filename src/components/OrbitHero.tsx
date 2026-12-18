'use client';

import React from 'react';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowRight,
  Compass,
  PenTool,
  Search,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { HeroSectionData, OrbitCardItem } from '@/types/homepage';

interface OrbitHeroProps {
  data: HeroSectionData;
}

const iconMap: Record<OrbitCardItem['icon'], React.ComponentType<{ className?: string }>> = {
  search: Search,
  share: Share2,
  pen: PenTool,
  compass: Compass,
  trending: TrendingUp,
  target: Target,
};

export function OrbitHero({ data }: OrbitHeroProps) {
  const cards = data.orbitCards.slice(0, 6);
  const leftNote = data.floatingNotes[0];
  const rightNote = data.floatingNotes[1];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-x-hidden pt-28 pb-14 sm:pt-32 sm:pb-24 lg:min-h-[840px] lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural dark-blue studio lighting contained within overflow-hidden */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 studio-grid-bg opacity-80" />
        <div className="absolute -top-36 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(57,135,247,0.22)_0%,rgba(11,29,58,0)_70%)]" />
        <div className="absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(120,183,255,0.14)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Editorial Headline & Conversion CTAs */}
          <div className="animate-hero-enter min-w-0 lg:col-span-6">
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#78B7FF]/25 bg-[#0B1D3A]/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78B7FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] sm:text-xs sm:tracking-[0.2em]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#3987F7] shadow-[0_0_10px_#3987F7]" />
              <span className="truncate">{data.eyebrow}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-6 font-display text-[2.65rem] leading-[1.03] tracking-[-0.025em] text-[#F5F7FC] sm:text-6xl lg:text-[4.35rem] xl:text-[4.85rem]"
            >
              <span className="block">{data.headlineLine1}</span>
              <span className="block italic text-[#78B7FF]">{data.headlineAccent}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#AAB8CC] sm:mt-6 sm:text-lg">
              {data.description}
            </p>

            {/* Primary & Secondary Pill CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={data.primaryCtaHref}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#1D62D6] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(57,135,247,0.8)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#276EE6]"
              >
                <span>{data.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={data.secondaryCtaHref}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white/15 bg-[#0B1D3A]/80 px-7 py-3.5 text-sm font-semibold text-[#F5F7FC] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#78B7FF]/45 hover:bg-[#102748]"
              >
                <span>{data.secondaryCtaLabel}</span>
              </a>
            </div>

            {/* Subtle capability focus row */}
            <div className="mt-9 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">
              <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#AAB8CC]">
                Core Focus
              </span>
              {['SEO', 'Social Media', 'Content Strategy', 'Meta Ads'].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/10 bg-[#0B1D3A]/70 px-3 py-1 text-xs font-medium text-[#F5F7FC]/90"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Portrait + 3D Orbiting Cards Composition */}
          <div className="relative flex min-w-0 flex-col items-center justify-center lg:col-span-6">
            {/* Rotating Circular Stamp Badge (Reference 1 detail) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 right-2 z-20 hidden h-24 w-24 items-center justify-center sm:flex lg:right-0"
            >
              <svg viewBox="0 0 120 120" className="h-full w-full animate-badge-spin">
                <defs>
                  <path
                    id="heroStampCircle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="#AAB8CC"
                  fontSize="8.8"
                  fontWeight="600"
                  letterSpacing="2.1"
                >
                  <textPath href="#heroStampCircle" textLength="264" lengthAdjust="spacing">
                    {data.rotatingBadgeText}
                  </textPath>
                </text>
              </svg>
              <Sparkles className="absolute h-4 w-4 text-[#78B7FF]" />
            </div>

            {/* Orbital Stage Container */}
            <div className="relative flex h-[370px] w-full max-w-[520px] items-center justify-center sm:h-[510px]">
              {/* Concentric Orbital Hairline Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-[#78B7FF]/18 sm:h-[420px] sm:w-[420px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[230px] w-[230px] rounded-full border border-dashed border-white/12 sm:h-[325px] sm:w-[325px]"
              />

              {/* Radial Glow Behind Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(57,135,247,0.34)_0%,rgba(16,39,72,0.22)_48%,transparent_72%)] sm:h-[320px] sm:w-[320px]"
              />

              {/* Curved SVG Connector Lines (Desktop & Tablet) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 520 510"
                fill="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
              >
                <path
                  d="M28 118 C 95 128, 125 182, 178 214"
                  stroke="url(#connectorLeft)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <path
                  d="M492 224 C 436 226, 396 244, 344 260"
                  stroke="url(#connectorRight)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <defs>
                  <linearGradient id="connectorLeft" x1="28" y1="118" x2="178" y2="214" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#78B7FF" stopOpacity="0.65" />
                    <stop offset="1" stopColor="#3987F7" stopOpacity="0.05" />
                  </linearGradient>
                  <linearGradient id="connectorRight" x1="492" y1="224" x2="344" y2="260" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#78B7FF" stopOpacity="0.65" />
                    <stop offset="1" stopColor="#3987F7" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Central Authentic Portrait */}
              <div className="relative z-10 flex h-[340px] w-[240px] items-end justify-center overflow-hidden rounded-[2.25rem] border border-white/15 bg-gradient-to-b from-[#102748]/70 via-[#0B1D3A]/85 to-[#07152E] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_32px_70px_-24px_rgba(2,8,20,0.95)] sm:h-[430px] sm:w-[300px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-6 h-40 rounded-full bg-[radial-gradient(circle,rgba(120,183,255,0.25),transparent_72%)]"
                />
                <Image
                  src={data.portraitUrl}
                  alt={data.portraitAlt}
                  width={416}
                  height={600}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 240px, 300px"
                  className="relative z-10 h-[96%] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(3,9,24,0.7)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#07152E] via-[#07152E]/55 to-transparent"
                />
              </div>

              {/* 3D Orbiting Ring of Glass Cards (always forward-facing, positioned around lower frame so face stays clear) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-7 z-30 hidden h-[155px] items-center justify-center sm:flex"
                style={{ perspective: '1200px' }}
              >
                <div
                  className="animate-orbit-ring pointer-events-auto relative h-24 w-40"
                  style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-8deg)' }}
                >
                  {cards.map((card, index) => {
                    const angle = (360 / cards.length) * index;
                    const Icon = iconMap[card.icon] || Sparkles;

                    return (
                      <div
                        key={`${card.label}-${index}`}
                        className="absolute inset-0 flex items-center justify-center"
                        style={{
                          transform: `rotateY(${angle}deg) translateZ(225px)`,
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        <div
                          className="animate-orbit-face w-40 rounded-2xl border border-white/15 bg-[#0B1D3A]/95 p-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_18px_36px_-18px_rgba(2,8,20,0.95)] transition-colors duration-200 hover:border-[#78B7FF]/45"
                          style={{ ['--card-angle' as string]: `${angle}deg` }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#3987F7]/20 text-[#78B7FF] ring-1 ring-[#78B7FF]/30">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-[#AAB8CC]">
                              {card.tag}
                            </span>
                          </div>
                          <p className="mt-2 text-xs font-semibold text-[#F5F7FC]">
                            {card.label}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-[10px] text-[#AAB8CC]">
                            {card.subtitle}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Floating Side Note Cards positioned cleanly away from the orbital ring */}
              {leftNote && (
                <div className="animate-float-slow glass-panel absolute left-0 top-8 z-30 hidden w-48 rounded-2xl p-3.5 sm:block xl:-left-6">
                  <span className="inline-block rounded-full bg-[#3987F7]/20 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#78B7FF]">
                    {leftNote.badge}
                  </span>
                  <p className="mt-2 text-xs font-semibold text-[#F5F7FC]">
                    {leftNote.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#AAB8CC]">
                    {leftNote.caption}
                  </p>
                </div>
              )}

              {rightNote && (
                <div className="animate-float-slow-delayed glass-panel absolute right-0 top-36 z-30 hidden w-48 rounded-2xl p-3.5 sm:block xl:-right-4">
                  <span className="inline-block rounded-full bg-white/8 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#78B7FF]">
                    {rightNote.badge}
                  </span>
                  <p className="mt-2 text-xs font-semibold text-[#F5F7FC]">
                    {rightNote.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#AAB8CC]">
                    {rightNote.caption}
                  </p>
                </div>
              )}
            </div>

            {/* Mobile-optimized lightweight glass cards strip */}
            <div className="mt-5 grid w-full max-w-md grid-cols-2 gap-2.5 sm:hidden">
              {cards.slice(0, 4).map((card) => {
                const Icon = iconMap[card.icon] || Sparkles;
                return (
                  <div
                    key={card.label}
                    className="glass-panel rounded-xl p-3"
                  >
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#3987F7]/20 text-[#78B7FF]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-[#F5F7FC]">
                        {card.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-snug text-[#AAB8CC]">
                      {card.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex items-center justify-between border-t border-white/8 pt-6 text-xs text-[#AAB8CC]">
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full px-2 py-1 transition-colors hover:text-[#78B7FF]"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#78B7FF]" aria-hidden="true" />
            <span>Scroll to explore strategy, services &amp; insights</span>
          </a>
          <p className="hidden font-mono text-[11px] tracking-wide text-[#AAB8CC]/80 sm:block">
            {data.bottomCaption.replace('\n', ' · ')}
          </p>
        </div>
      </div>
    </section>
  );
}
