import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { LinkedInIcon } from './SocialIcons';
import type { SiteSettings } from '@/types/homepage';
import { BrandMark } from './BrandMark';

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#050F22] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home">
              <BrandMark name={settings.brandName} subtitle={settings.brandTitle} />
              <span className="sr-only"> — Top of page</span>
            </a>
            <p className="mt-4 max-w-sm font-display text-xl italic leading-snug text-[#F5F7FC]/90">
              &ldquo;{settings.quote}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#AAB8CC]">{settings.tagline}</p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#78B7FF]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {settings.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#AAB8CC] transition-colors hover:text-[#F5F7FC]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#78B7FF]">
              Contact &amp; Social
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#AAB8CC]">
              <li>
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5F7FC]"
                >
                  <Mail className="h-4 w-4 text-[#78B7FF]" aria-hidden="true" />
                  <span>{settings.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5F7FC]"
                >
                  <Phone className="h-4 w-4 text-[#78B7FF]" aria-hidden="true" />
                  <span>{settings.contact.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#78B7FF]" aria-hidden="true" />
                <span>{settings.contact.location}</span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {settings.socialLinks
                .filter((s) => s.platform === 'linkedin' || s.platform === 'whatsapp')
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0B1D3A] px-3.5 py-1.5 text-xs font-medium text-[#F5F7FC] transition-colors hover:border-[#78B7FF]/45"
                  >
                    {social.platform === 'linkedin' ? (
                      <LinkedInIcon className="h-3.5 w-3.5 text-[#78B7FF]" />
                    ) : (
                      <MessageCircle className="h-3.5 w-3.5 text-[#78B7FF]" aria-hidden="true" />
                    )}
                    <span>{social.label}</span>
                  </a>
                ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 text-xs text-[#AAB8CC] sm:flex-row sm:items-center">
          <p>{settings.copyrightText}</p>
          <p>Built with Next.js &amp; Sanity CMS</p>
        </div>
      </div>
    </footer>
  );
}
