import { defineField, defineType } from 'sanity';

export const aboutSectionType = defineType({
  name: 'aboutSection',
  title: 'About Section',
  type: 'document',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'heading', title: 'Section Heading', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'lead', title: 'Lead Statement', type: 'text', rows: 2 }),
    defineField({
      name: 'paragraphs',
      title: 'Biography Paragraphs',
      type: 'array',
      of: [{ type: 'text' }],
    }),
    defineField({
      name: 'portrait',
      title: 'About Portrait Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Alt Text', type: 'string' }),
      ],
    }),
    defineField({
      name: 'pillars',
      title: 'Core Strategy Pillars',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Pillar Title', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 3, validation: (r) => r.required() }),
          ],
        },
      ],
    }),
    defineField({ name: 'toolsHeading', title: 'Tools Heading', type: 'string' }),
    defineField({ name: 'toolsDescription', title: 'Tools Description', type: 'text', rows: 2 }),
    defineField({
      name: 'tools',
      title: 'Marketing Tools & Platforms',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Tool Name', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'category', title: 'Category', type: 'string' }),
          ],
        },
      ],
    }),
  ],
});
