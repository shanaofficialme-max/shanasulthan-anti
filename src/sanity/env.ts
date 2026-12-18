export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01';

const rawProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';

// Treat unset or placeholder project IDs as unconfigured so the homepage
// falls back gracefully without failing build or runtime requests.
export const isSanityConfigured =
  Boolean(rawProjectId) &&
  rawProjectId !== 'your_project_id' &&
  /^[a-z0-9-]+$/.test(rawProjectId);

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export const projectId = isSanityConfigured ? rawProjectId : '';
