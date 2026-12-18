import { createClient } from 'next-sanity';
import { apiVersion, dataset, isSanityConfigured, projectId } from '../env';

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: 'published',
    })
  : null;

export function getServerClient() {
  if (!isSanityConfigured) return null;

  const token = process.env.SANITY_API_READ_TOKEN;

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: !token,
    token: token || undefined,
    perspective: token ? 'drafts' : 'published',
  });
}
