import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '../access'
import { articleEditor } from '../fields/richText'
import { slugField } from '../fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { previewUrl } from '../lib/previewUrl'

export const Vacancies: CollectionConfig = {
  slug: 'vacancies',
  labels: { singular: 'Vacancy', plural: 'Careers (vacancies)' },
  admin: {
    hideAPIURL: true,
    group: 'Website',
    useAsTitle: 'title',
    defaultColumns: ['title', 'location', 'type', 'closingDate', '_status'],
    description: 'Open positions. Vacancies disappear from the website automatically after the closing date.',
    livePreview: { url: previewUrl('careers') },
    preview: (data) => previewUrl('careers')({ data }),
  },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 20 },
  defaultSort: 'closingDate',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Job title' },
    {
      type: 'row',
      fields: [
        {
          name: 'department',
          type: 'select',
          options: ['Audit & Assurance', 'Tax', 'Advisory', 'Consulting', 'Human Capital', 'Business Development', 'Operations'].map((v) => ({ label: v, value: v })),
        },
        {
          name: 'location',
          type: 'select',
          defaultValue: 'Nairobi',
          required: true,
          options: ['Nairobi', 'Kampala', 'Hybrid', 'Remote'].map((v) => ({ label: v, value: v })),
        },
        {
          name: 'type',
          type: 'select',
          label: 'Job type',
          defaultValue: 'Full-time',
          required: true,
          options: ['Full-time', 'Contract', 'Internship', 'Graduate trainee', 'Attachment'].map((v) => ({ label: v, value: v })),
        },
      ],
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      maxLength: 260,
      admin: { description: 'One or two sentences shown on the careers page.' },
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
      label: 'Full job description',
      editor: articleEditor,
      admin: { description: 'Responsibilities, requirements and anything else candidates should know.' },
    },
    slugField(),
    {
      name: 'closingDate',
      type: 'date',
      required: true,
      label: 'Applications close on',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } },
    },
    {
      name: 'acceptApplications',
      type: 'checkbox',
      defaultValue: true,
      label: 'Accept applications through the website',
      admin: { position: 'sidebar', description: 'Untick to show the role without the application form.' },
    },
  ],
}
