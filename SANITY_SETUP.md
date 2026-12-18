# Sanity CMS Setup Guide — Shana Sulthan Portfolio

This portfolio homepage uses **Sanity CMS** with a built-in graceful fallback to the verified `shanasulthan.com` content when Sanity credentials are not yet configured.

## 1. Create a Sanity Project

1. Sign in at [sanity.io](https://www.sanity.io/) and create a new project (e.g., `Shana Sulthan Portfolio`).
2. Choose or create a dataset (default: `production`).
3. Copy your **Project ID** from the Sanity Manage dashboard.

## 2. Configure Environment Variables

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

Update `.env.local` with your real values:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_real_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
NEXT_PUBLIC_SITE_URL=https://shanasulthan.com
```

> **Security note:** Never expose `SANITY_API_READ_TOKEN` in client-side code (`NEXT_PUBLIC_*`). Keep tokens server-side only.

## 3. Configure CORS Origins in Sanity

In the Sanity dashboard (`manage.sanity.io` -> **API** -> **CORS Origins**), add:
- `http://localhost:3000` (check **Allow credentials** for Studio)
- Your production domain (e.g., `https://shanasulthan.com`)

## 4. Access Sanity Studio

Start the Next.js server (`npm run dev` or `npm run start`) and visit:

```text
http://localhost:3000/studio
```

## 5. Editable Content Schemas

Once signed in to `/studio`, you can create and manage:

| Schema | Controls |
| --- | --- |
| **Site Settings** | Brand name, navigation links, contact details, social URLs, copyright |
| **Homepage Hero** | Eyebrow, headline, supporting copy, portrait image, CTAs, orbital cards |
| **About Section** | Bio paragraphs, portrait, core pillars, marketing tools |
| **Services** | Service cards (SEO, SMM, Content Creation, Content Strategy, Performance, Meta Ads) |
| **Projects / Portfolio Work** | Featured client work, categories, images, deliverables, optional live URLs |
| **Strategy & Approach Steps** | 5-step workflow items |
| **Testimonials** | Reviewer names, roles, quotes, avatars |
| **Featured Blog Posts** | Article titles, dates, excerpts, cover images, links |
| **SEO Settings** | SEO title, meta description, canonical URL, keywords, Open Graph image |

Whenever a Sanity document is published, the Next.js server revalidates and reflects the updated CMS content while falling back cleanly for any sections not yet populated.
