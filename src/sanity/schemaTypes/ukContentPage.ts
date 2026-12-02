// ukContentPage.ts — editorial content model (new schema)
export default {
  name: 'ukContentPage',
  title: 'UK Content Page',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (Rule: any) => Rule.required() },
    { name: 'pageCategory', title: 'Page Category', type: 'string', options: { list: [
      'Editorial','Insight','Guide','Announcement','Other',
    ] } },
    { name: 'introduction', title: 'Introduction', type: 'text', rows: 3 },
    { name: 'hero', title: 'Hero', type: 'object', fields: [
      { name: 'headline', title: 'Headline', type: 'string' },
      { name: 'subheadline', title: 'Subheadline', type: 'string' },
      { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
    ] },
    { name: 'content', title: 'Content', type: 'array', of: [{ type: 'block' }] },
    { name: 'relatedPages', title: 'Related Pages', type: 'array', of: [{ type: 'reference', to: [{ type: 'ukContentPage' }] }] },
    { name: 'relatedProperties', title: 'Related Properties', type: 'array', of: [{ type: 'reference', to: [{ type: 'ukProperty' }] }] },
    { name: 'relatedLocations', title: 'Related Locations', type: 'array', of: [{ type: 'reference', to: [{ type: 'ukLocation' }] }] },
    { name: 'relatedResearch', title: 'Related Research', type: 'array', of: [{ type: 'reference', to: [{ type: 'ukResearch' }] }] },
    { name: 'seoTitle', title: 'SEO Title', type: 'string' },
    { name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 2 },
    { name: 'publicationStatus', title: 'Publication Status', type: 'string', options: { list: ['draft','published','archived'] }, initialValue: 'draft' },
  ],
};
