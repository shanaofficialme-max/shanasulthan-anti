import { defineField, defineType } from 'sanity';

export const blogPostType = defineType({
  name: 'blogPost',
  title: 'Featured Blog Posts',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Article Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Category', type: 'string' }),
    defineField({ name: 'publishedAt', title: 'Published Date', type: 'datetime', validation: (r) => r.required() }),
    defineField({ name: 'displayDate', title: 'Formatted Display Date', type: 'string' }),
    defineField({ name: 'excerpt', title: 'Short Summary', type: 'text', rows: 3, validation: (r) => r.required() }),
    defineField({ name: 'url', title: 'Article URL', type: 'url', validation: (r) => r.required() }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    }),
    defineField({ name: 'featured', title: 'Featured on Homepage', type: 'boolean', initialValue: true }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});
