import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * Career — a job opening managed from Sanity Studio.
 *
 * Publishing a document of this type with "Currently Hiring" enabled makes it
 * appear automatically on the careers page: in the application form dropdown
 * and as an expandable opportunity panel. No code changes are required to
 * post, reorder or retire a position.
 */
export default defineType({
  name: 'career',
  title: 'Career — Job Opening',
  type: 'document',
  groups: [
    { name: 'overview', title: 'Overview', default: true },
    { name: 'details', title: 'Role Details' },
    { name: 'content', title: 'Content' },
    { name: 'visibility', title: 'Visibility' },
  ],
  fields: [
    // ── Overview ────────────────────────────────────────────────────────────
    defineField({
      name: 'title',
      title: 'Job Title',
      type: 'string',
      description:
        'e.g. "Secretary" or "Associate Capital Advisor". Shown in the application form dropdown.',
      group: 'overview',
      validation: (Rule) =>
        Rule.required().max(80).error('The job title is required (max 80 characters).'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Unique identifier, generated from the job title.',
      group: 'overview',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required().error('A slug is required.'),
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment Type',
      type: 'string',
      description: 'Displayed next to the position title on the careers page.',
      group: 'overview',
      options: {
        list: ['Part-Time', 'Full-Time', 'Contract', 'Commission-Based', 'Internship'],
        layout: 'radio',
      },
      initialValue: 'Part-Time',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'e.g. "Remote — Kenya".',
      group: 'overview',
      initialValue: 'Remote — Kenya',
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      description: 'One or two sentences shown directly under the position title.',
      group: 'overview',
    }),

    // ── Role Details ────────────────────────────────────────────────────────
    defineField({
      name: 'compensation',
      title: 'Compensation (Headline)',
      type: 'string',
      description:
        'e.g. "KSh 500 per week to start" or "Commission-based — No fixed salary".',
      group: 'details',
    }),
    defineField({
      name: 'compensationNotes',
      title: 'Compensation Notes',
      type: 'text',
      rows: 3,
      description:
        'Extra context, e.g. how compensation may grow with responsibilities, activity and revenue generated.',
      group: 'details',
    }),
    defineField({
      name: 'earningOpportunities',
      title: 'Earning / Revenue Opportunities',
      type: 'text',
      rows: 4,
      description:
        'Commissions, transaction-based fees and other variable earning opportunities for this role.',
      group: 'details',
    }),
    defineField({
      name: 'responsibilities',
      title: 'Core Responsibilities',
      type: 'array',
      description: 'One item per bullet point shown on the page.',
      group: 'details',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'requirements',
      title: 'Requirements (Role-Specific)',
      type: 'array',
      description:
        'Position-specific requirements. The general "Who We Are Looking For" list stays on the page for all roles.',
      group: 'details',
      of: [defineArrayMember({ type: 'string' })],
    }),

    // ── Content ─────────────────────────────────────────────────────────────
    defineField({
      name: 'aboutTheRole',
      title: 'About the Role',
      type: 'array',
      description: 'Long-form description with headings, lists and links.',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bullet', value: 'bullet' },
            { title: 'Numbered', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [{ name: 'href', title: 'URL', type: 'url' }],
              },
            ],
          },
        }),
      ],
    }),

    // ── Visibility ──────────────────────────────────────────────────────────
    defineField({
      name: 'isActive',
      title: 'Currently Hiring',
      type: 'boolean',
      description: 'Only positions marked as hiring appear on the careers page.',
      group: 'visibility',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first on the page.',
      group: 'visibility',
      initialValue: 0,
    }),
    defineField({
      name: 'postedAt',
      title: 'Posted At',
      type: 'datetime',
      group: 'visibility',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      employmentType: 'employmentType',
      isActive: 'isActive',
      order: 'order',
    },
    prepare({ title, employmentType, isActive, order }) {
      return {
        title: title ?? 'Untitled position',
        subtitle: [
          employmentType,
          typeof order === 'number' ? `#${order}` : null,
          isActive === false ? 'Hidden' : 'Live',
        ]
          .filter(Boolean)
          .join(' · '),
      };
    },
  },
});
