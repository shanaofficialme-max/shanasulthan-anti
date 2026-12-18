'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { LinkedInIcon } from './SocialIcons';
import type { ContactDetails, SocialLink } from '@/types/homepage';
import { RevealSection } from './RevealSection';

interface ContactSectionProps {
  contact: ContactDetails;
  socialLinks: SocialLink[];
}

export function ContactSection({ contact, socialLinks }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Digital Marketing Strategy');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Enquiry: ${service} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nFocus Area: ${service}\n\nMessage:\n${message}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hi Shana, I visited your portfolio and would like to discuss ${service} for my brand.`,
  );

  return (
    <RevealSection
      id="contact"
      ariaLabelledBy="contact-heading"
      className="relative border-t border-white/8 bg-[#0B1D3A]/60 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(ellipse_at_bottom,rgba(57,135,247,0.22),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left: Conversion CTA & Authentic Contact Details */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#78B7FF]/25 bg-[#07152E]/85 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#78B7FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3987F7]" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </div>

              <h2
                id="contact-heading"
                className="mt-5 font-display text-4xl leading-[1.08] tracking-[-0.02em] text-[#F5F7FC] sm:text-5xl"
              >
                {contact.heading}
              </h2>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#AAB8CC] sm:text-lg">
                {contact.subheading}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#1D62D6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(57,135,247,0.85)] transition-all hover:-translate-y-0.5 hover:bg-[#276EE6]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{contact.ctaLabel} on WhatsApp</span>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 bg-[#07152E]/80 px-6 py-3 text-sm font-semibold text-[#F5F7FC] transition-colors hover:border-[#78B7FF]/45"
                >
                  <Mail className="h-4 w-4 text-[#78B7FF]" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </div>

              {/* Direct Contact Info Cards */}
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#07152E]/70 p-4 transition-colors hover:border-[#78B7FF]/40"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3987F7]/18 text-[#78B7FF]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#AAB8CC]">Phone</p>
                    <p className="text-sm font-semibold text-[#F5F7FC]">{contact.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#07152E]/70 p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3987F7]/18 text-[#78B7FF]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#AAB8CC]">Location</p>
                    <p className="text-sm font-semibold text-[#F5F7FC]">{contact.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/12 bg-[#07152E]/75 px-4 py-1.5 text-xs font-medium text-[#AAB8CC] transition-colors hover:border-[#78B7FF]/45 hover:text-[#F5F7FC]"
                  >
                    {social.platform === 'linkedin' && (
                      <LinkedInIcon className="h-3.5 w-3.5 text-[#78B7FF]" />
                    )}
                    {social.platform === 'whatsapp' && (
                      <MessageCircle className="h-3.5 w-3.5 text-[#78B7FF]" aria-hidden="true" />
                    )}
                    {social.platform === 'email' && (
                      <Mail className="h-3.5 w-3.5 text-[#78B7FF]" aria-hidden="true" />
                    )}
                    {social.platform === 'phone' && (
                      <Phone className="h-3.5 w-3.5 text-[#78B7FF]" aria-hidden="true" />
                    )}
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Project Enquiry Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/12 bg-[#07152E]/85 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:p-8"
              >
                <h3 className="text-xl font-semibold text-[#F5F7FC]">
                  Start a Conversation
                </h3>
                <p className="mt-1.5 text-sm text-[#AAB8CC]">
                  Share a few details about your brand and goals. Your enquiry opens directly in your email client or WhatsApp.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-medium uppercase tracking-wider text-[#AAB8CC]"
                      >
                        Your Name
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="mt-1.5 w-full rounded-xl border border-white/14 bg-[#0B1D3A]/85 px-4 py-3 text-sm text-[#F5F7FC] placeholder:text-[#AAB8CC]/55 focus:border-[#78B7FF]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-medium uppercase tracking-wider text-[#AAB8CC]"
                      >
                        Email Address
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@brand.com"
                        className="mt-1.5 w-full rounded-xl border border-white/14 bg-[#0B1D3A]/85 px-4 py-3 text-sm text-[#F5F7FC] placeholder:text-[#AAB8CC]/55 focus:border-[#78B7FF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-xs font-medium uppercase tracking-wider text-[#AAB8CC]"
                    >
                      Service Needed
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/14 bg-[#0B1D3A] px-4 py-3 text-sm text-[#F5F7FC] focus:border-[#78B7FF]"
                    >
                      <option value="Digital Marketing Strategy">Digital Marketing Strategy</option>
                      <option value="Search Engine Optimization (SEO)">Search Engine Optimization (SEO)</option>
                      <option value="Social Media Marketing">Social Media Marketing</option>
                      <option value="Content Creation & Strategy">Content Creation &amp; Strategy</option>
                      <option value="Performance Marketing & Meta Ads">Performance Marketing &amp; Meta Ads</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-medium uppercase tracking-wider text-[#AAB8CC]"
                    >
                      Tell Me About Your Business
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What are your growth goals for the next 3-6 months?"
                      className="mt-1.5 w-full rounded-xl border border-white/14 bg-[#0B1D3A]/85 px-4 py-3 text-sm text-[#F5F7FC] placeholder:text-[#AAB8CC]/55 focus:border-[#78B7FF]"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#1D62D6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(57,135,247,0.8)] transition-all hover:bg-[#276EE6]"
                  >
                    <span>Send Enquiry via Email</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={`https://wa.me/917025222247?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0B1D3A] px-5 py-3 text-sm font-semibold text-[#F5F7FC] transition-colors hover:border-[#78B7FF]/45"
                  >
                    <MessageCircle className="h-4 w-4 text-[#78B7FF]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {submitted && (
                  <p
                    role="status"
                    className="mt-4 flex items-center gap-2 rounded-xl border border-[#78B7FF]/30 bg-[#3987F7]/15 px-4 py-2.5 text-xs text-[#F5F7FC]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#78B7FF]" aria-hidden="true" />
                    <span>
                      Your email draft has been prepared for {contact.email}. You can also message directly via WhatsApp.
                    </span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
