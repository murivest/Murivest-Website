// ukApartmentUnit.ts — individual apartment unit model (new schema)
export default {
  name: 'ukApartmentUnit',
  title: 'UK Apartment Unit',
  type: 'document',
  fields: [
    { name: 'unitTitle', title: 'Unit Title', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'unitReference', title: 'Unit Reference', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'unitTitle' }, validation: (Rule: any) => Rule.required() },
    { name: 'parentDevelopment', title: 'Parent Development', type: 'reference', to: [{ type: 'ukDevelopment' }], validation: (Rule: any) => Rule.required() },
    { name: 'unitNumber', title: 'Unit Number', type: 'string' },
    { name: 'floor', title: 'Floor', type: 'string' },
    { name: 'bedrooms', title: 'Bedrooms', type: 'number' },
    { name: 'bathrooms', title: 'Bathrooms', type: 'number' },
    { name: 'internalArea', title: 'Internal Area', type: 'number' },
    { name: 'areaUnit', title: 'Area Unit', type: 'string', options: { list: ['sq ft','sq m'] }, initialValue: 'sq ft' },
    { name: 'price', title: 'Price', type: 'number' },
    { name: 'currency', title: 'Currency', type: 'string', initialValue: 'GBP' },
    { name: 'availabilityStatus', title: 'Availability Status', type: 'string', options: { list: [
      'Available', 'Reserved', 'Sold', 'Under Offer', 'Coming Soon',
    ] }, initialValue: 'Available' },
    { name: 'tenure', title: 'Tenure', type: 'string' },
    { name: 'serviceCharge', title: 'Service Charge', type: 'string' },
    { name: 'groundRent', title: 'Ground Rent', type: 'string' },
    { name: 'floorPlan', title: 'Floor Plan', type: 'image' },
    { name: 'images', title: 'Images', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] },
    { name: 'description', title: 'Description', type: 'array', of: [{ type: 'block' }] },
    { name: 'rentalEstimate', title: 'Rental Estimate', type: 'string' },
    { name: 'publicationStatus', title: 'Publication Status', type: 'string', options: { list: ['draft','published','archived'] }, initialValue: 'draft' },
  ],
  preview: {
    select: { title: 'unitTitle', subtitle: 'availabilityStatus', media: 'floorPlan' },
  },
};
