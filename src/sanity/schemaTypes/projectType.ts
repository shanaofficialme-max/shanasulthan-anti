import { defineField, defineType } from 'sanity';

export const projectType = defineType({
  name: 'project',
  title: 'Projects / Portfolio Work',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Project Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Service / Category', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Short Description', type: 'text', rows: 3, validation: (r) => r.required() }),
    defineField({
      name: 'image',
      title: 'Project Preview Image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    }),
    defineField({
      name: 'projectUrl',
      title: 'Live Project URL (Optional)',
      type: 'url',
    }),
    defineField({
      name: 'deliverables',
      title: 'Deliverables / Focus Tags',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({ name: 'featured', title: 'Show on Homepage', type: 'boolean', initialValue: true }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});
