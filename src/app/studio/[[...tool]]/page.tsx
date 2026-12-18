'use client';

import Link from 'next/link';
import { NextStudio } from 'next-sanity/studio';
import { isSanityConfigured } from '@/sanity/env';
import config from '../../../../sanity.config';

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#07152E] px-6 py-16 text-[#F5F7FC]">
        <div className="glass-panel max-w-xl rounded-3xl p-8 sm:p-10">
          <span className="inline-block rounded-full border border-[#78B7FF]/30 bg-[#0B1D3A] px-3 py-1 font-mono text-xs uppercase tracking-widest text-[#78B7FF]">
            Sanity Studio Setup
          </span>
          <h1 className="mt-4 font-display text-3xl text-[#F5F7FC] sm:text-4xl">
            Connect Your Sanity Project
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#AAB8CC]">
            The portfolio homepage is live using its built-in fallback content. To enable Sanity
            Studio editing on Vercel or locally, configure these environment variables:
          </p>
          <pre className="mt-5 overflow-x-auto rounded-2xl border border-white/12 bg-[#050F22] p-4 font-mono text-xs leading-relaxed text-[#78B7FF]">
{`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01`}
          </pre>
          <p className="mt-4 text-xs leading-relaxed text-[#AAB8CC]">
            Then add your Vercel deployment URL and custom domain under{' '}
            <strong className="text-[#F5F7FC]">API &rarr; CORS Origins</strong> in{' '}
            <span className="text-[#F5F7FC]">manage.sanity.io</span> (with credentials enabled)
            and redeploy.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-full bg-[#1D62D6] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#276EE6]"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
