import { defineField, defineType } from 'sanity';

export const strategyStepType = defineType({
  name: 'strategyStep',
  title: 'Strategy & Approach Steps',
  type: 'document',
  fields: [
    defineField({ name: 'stepNumber', title: 'Step Number (e.g. 01)', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'title', title: 'Step Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3, validation: (r) => r.required() }),
    defineField({ name: 'focusLabel', title: 'Focus Label', type: 'string' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});
