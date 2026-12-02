// ukFAQ.ts — FAQ model (new schema)
export default {
  name: 'ukFAQ',
  title: 'UK FAQ',
  type: 'document',
  fields: [
    { name: 'question', title: 'Question', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'answer', title: 'Answer', type: 'array', of: [{ type: 'block' }], validation: (Rule: any) => Rule.required() },
    { name: 'category', title: 'Category', type: 'string', options: { list: [
      'General','Buying','Renting','Investing','Selling','Legal','Other',
    ] } },
    { name: 'relatedPage', title: 'Related Page', type: 'string', description: 'Route path, e.g. /united-kingdom/buy' },
    { name: 'displayOrder', title: 'Display Order', type: 'number', initialValue: 0 },
    { name: 'publicationStatus', title: 'Publication Status', type: 'string', options: { list: ['draft','published','archived'] }, initialValue: 'draft' },
  ],
};
