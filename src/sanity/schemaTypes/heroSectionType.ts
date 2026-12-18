import { defineField, defineType } from 'sanity';

export const heroSectionType = defineType({
  name: 'heroSection',
  title: 'Homepage Hero',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headlineLine1',
      title: 'Headline Line 1',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headlineAccent',
      title: 'Headline Accent Line',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Supporting Paragraph',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'primaryCtaLabel',
      title: 'Primary CTA Label',
      type: 'string',
    }),
    defineField({
      name: 'primaryCtaHref',
      title: 'Primary CTA Link',
      type: 'string',
    }),
    defineField({
      name: 'secondaryCtaLabel',
      title: 'Secondary CTA Label',
      type: 'string',
    }),
    defineField({
      name: 'secondaryCtaHref',
      title: 'Secondary CTA Link',
      type: 'string',
    }),
    defineField({
      name: 'portrait',
      title: 'Profile Portrait',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'orbitCards',
      title: 'Orbiting Glass Cards',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Card Title', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'subtitle', title: 'Short Description', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'tag', title: 'Tag', type: 'string' }),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {
                list: ['search', 'share', 'pen', 'compass', 'trending', 'target'],
              },
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'floatingNotes',
      title: 'Side Floating Cards',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'caption', title: 'Caption', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'badge', title: 'Badge Label', type: 'string' }),
          ],
        },
      ],
    }),
    defineField({
      name: 'rotatingBadgeText',
      title: 'Rotating Stamp Text',
      type: 'string',
    }),
    defineField({
      name: 'bottomCaption',
      title: 'Corner Caption',
      type: 'string',
    }),
  ],
});
