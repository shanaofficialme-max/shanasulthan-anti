import type { SchemaTypeDefinition } from 'sanity';
import { aboutSectionType } from './aboutSectionType';
import { blogPostType } from './blogPostType';
import { heroSectionType } from './heroSectionType';
import { projectType } from './projectType';
import { seoSettingsType } from './seoSettingsType';
import { serviceType } from './serviceType';
import { siteSettingsType } from './siteSettingsType';
import { strategyStepType } from './strategyStepType';
import { testimonialType } from './testimonialType';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettingsType,
    heroSectionType,
    aboutSectionType,
    serviceType,
    projectType,
    strategyStepType,
    testimonialType,
    blogPostType,
    seoSettingsType,
  ],
};
