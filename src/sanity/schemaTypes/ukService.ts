// ukService.ts — service model (new schema)
export default {
  name: 'ukService',
  title: 'UK Service',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (Rule: any) => Rule.required() },
    { name: 'serviceCategory', title: 'Service Category', type: 'string', options: { list: [
      'Acquisition Advisory','Disposal Advisory','Investment Advisory','Off-Market Sourcing',
      'Portfolio Advisory','Occupier Advisory','Auction Advisory','International Capital','Other',
    ] } },
    { name: 'shortDescription', title: 'Short Description', type: 'text', rows: 3 },
    { name: 'fullDescription', title: 'Full Description', type: 'array', of: [{ type: 'block' }] },
    { name: 'targetClients', title: 'Target Clients', type: 'array', of: [{ type: 'string' }] },
    { name: 'engagementProcess', title: 'Engagement Process', type: 'array', of: [{ type: 'block' }] },
    { name: 'deliverables', title: 'Deliverables', type: 'array', of: [{ type: 'string' }] },
    { name: 'considerations', title: 'Considerations', type: 'array', of: [{ type: 'block' }] },
    { name: 'relatedServices', title: 'Related Services', type: 'array', of: [{ type: 'reference', to: [{ type: 'ukService' }] }] },
    { name: 'relatedSectors', title: 'Related Sectors', type: 'array', of: [{ type: 'reference', to: [{ type: 'ukSector' }] }] },
    { name: 'relatedResearch', title: 'Related Research', type: 'array', of: [{ type: 'reference', to: [{ type: 'ukResearch' }] }] },
    { name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true } },
    { name: 'seoTitle', title: 'SEO Title', type: 'string' },
    { name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 2 },
    { name: 'publicationStatus', title: 'Publication Status', type: 'string', options: { list: ['draft','published','archived'] }, initialValue: 'draft' },
  ],
};
