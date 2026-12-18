# Shana Sulthan — Digital Marketing Strategist Portfolio

Premium dark-blue personal brand homepage built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Sanity CMS**.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the homepage, or [http://localhost:3000/studio](http://localhost:3000/studio) for Sanity Studio.

> The homepage includes a complete fallback dataset (`src/data/fallbackHomepageData.ts`), so it builds and renders cleanly even before Sanity credentials are configured.

## Environment Variables

Copy `.env.local.example` to `.env.local` for local Sanity editing, or add the same variables in your **Vercel Project Settings -> Environment Variables**:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL (e.g. `https://shanasulthan.com`) |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | For CMS | Sanity Project ID from `manage.sanity.io` |
| `NEXT_PUBLIC_SANITY_DATASET` | For CMS | Dataset name (default: `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Optional | Sanity API version (default: `2025-01-01`) |
| `SANITY_API_READ_TOKEN` | Optional | Server-only read token for draft previews (never prefix with `NEXT_PUBLIC_`) |

## Deploying on Vercel

1. Push this repository to GitHub (`shanaofficialme-max/shanasulthan-anti`).
2. Go to [vercel.com/new](https://vercel.com/new) and import `shanaofficialme-max/shanasulthan-anti`.
3. Keep the default **Next.js** framework preset (Root Directory: `./`, Node.js `20.x` or `22.x`).
4. Add `NEXT_PUBLIC_SITE_URL` (and your Sanity variables when ready) under **Environment Variables**.
5. Click **Deploy**.
6. After connecting your domain (`shanasulthan.com`) in Vercel **Settings -> Domains**, add both your `.vercel.app` URL and custom domain under **API -> CORS Origins** in [manage.sanity.io](https://www.sanity.io/manage) with **Allow credentials** enabled so `/studio` works in production.

See [SANITY_SETUP.md](./SANITY_SETUP.md) for detailed Sanity schema and Studio configuration notes.
