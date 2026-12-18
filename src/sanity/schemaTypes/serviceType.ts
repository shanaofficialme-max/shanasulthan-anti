import { defineField, defineType } from 'sanity';

export const serviceType = defineType({
  name: 'service',
  title: 'Services',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Service Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Short Category Tag', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3, validation: (r) => r.required() }),
    defineField({
      name: 'icon',
      title: 'Icon Key',
      type: 'string',
      options: {
        list: ['search', 'share', 'pen', 'compass', 'trending', 'megaphone'],
      },
    }),
    defineField({
      name: 'highlights',
      title: 'Key Focus Areas',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
});
