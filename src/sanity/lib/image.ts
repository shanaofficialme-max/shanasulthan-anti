import { createImageUrlBuilder } from '@sanity/image-url';
import { dataset, isSanityConfigured, projectId } from '../env';

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

type ImageSource = Parameters<NonNullable<typeof builder>['image']>[0];

export function urlForImage(source: ImageSource | string | null | undefined): string | null {
  if (!source) return null;
  if (typeof source === 'string') return source;
  if (!builder) return null;

  try {
    return builder.image(source).auto('format').fit('max').url();
  } catch {
    return null;
  }
}
