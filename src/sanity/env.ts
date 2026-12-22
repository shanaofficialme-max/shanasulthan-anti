export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01';

const envProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();

// Fall back to the portfolio Sanity project ID ('1cgteyt2') when no override
// is provided via environment variables so /studio works out of the box.
export const projectId =
  envProjectId && envProjectId !== 'your_project_id' && /^[a-z0-9-]+$/.test(envProjectId)
    ? envProjectId
    : '1cgteyt2';

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export const isSanityConfigured = Boolean(projectId);
