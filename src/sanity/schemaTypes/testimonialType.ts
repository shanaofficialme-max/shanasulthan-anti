import { defineField, defineType } from 'sanity';

export const testimonialType = defineType({
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Reviewer Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', title: 'Role / Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'quote', title: 'Testimonial Wording', type: 'text', rows: 4, validation: (r) => r.required() }),
    defineField({
      name: 'avatar',
      title: 'Reviewer Photo',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});
