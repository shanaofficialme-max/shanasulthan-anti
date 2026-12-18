'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { NavItem } from '@/types/homepage';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  brandName: string;
  brandTitle: string;
  navItems: NavItem[];
  ctaLabel: string;
  ctaHref: string;
}

export function Navbar({
  brandName,
  brandTitle,
  navItems,
  ctaLabel,
  ctaHref,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#07152E]/85 py-3 shadow-[0_12px_40px_-18px_rgba(2,8,20,0.9)] backdrop-blur-xl'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="rounded-xl focus-visible:outline-none"
        >
          <BrandMark name={brandName} subtitle={brandTitle} />
          <span className="sr-only"> — Return to top</span>
        </a>

        {/* Desktop floating glass nav pill inspired by Orbit Hero */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/12 bg-[#0B1D3A]/75 px-2 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-[#AAB8CC] transition-colors duration-200 hover:bg-white/8 hover:text-[#F5F7FC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={ctaHref}
            className="hidden items-center gap-2 rounded-full bg-[#1D62D6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(57,135,247,0.75)] transition-all duration-200 hover:bg-[#276EE6] hover:shadow-[0_0_32px_-4px_rgba(120,183,255,0.85)] sm:inline-flex"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0B1D3A]/80 text-[#F5F7FC] transition-colors hover:border-[#78B7FF]/45 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="mx-4 mt-3 rounded-2xl border border-white/14 bg-[#0B1D3A]/96 p-4 shadow-[0_24px_60px_-15px_rgba(2,8,20,0.95)] backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium text-[#F5F7FC] transition-colors hover:bg-white/8 hover:text-[#78B7FF]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#AAB8CC]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-white/10 pt-3">
            <a
              href={ctaHref}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1D62D6] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(57,135,247,0.75)]"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
