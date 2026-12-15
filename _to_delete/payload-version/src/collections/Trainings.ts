import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '../access'
import { articleEditor } from '../fields/richText'
import { slugField } from '../fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { previewUrl } from '../lib/previewUrl'

export const Trainings: CollectionConfig = {
  slug: 'trainings',
  labels: { singular: 'Training', plural: 'Trainings & events' },
  admin: {
    hideAPIURL: true,
    group: 'Website',
    useAsTitle: 'title',
    defaultColumns: ['title', 'startDate', 'format', '_status'],
    description: 'Workshops, tax breakfasts, forums and courses. Past trainings move to the "Past" list automatically.',
    livePreview: { url: previewUrl('trainings') },
    preview: (data) => previewUrl('trainings')({ data }),
  },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 20 },
  defaultSort: 'startDate',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      maxLength: 260,
      admin: { description: 'One or two sentences shown on the trainings page.' },
    },
    { name: 'coverImage', type: 'upload', relationTo: 'media', label: 'Poster or cover image' },
    {
      type: 'row',
      fields: [
        {
          name: 'startDate',
          type: 'date',
          required: true,
          label: 'Starts',
          admin: { date: { pickerAppearance: 'dayAndTime', displayFormat: 'd MMM yyyy, h:mm a' } },
        },
        {
          name: 'endDate',
          type: 'date',
          label: 'Ends (optional)',
          admin: { date: { pickerAppearance: 'dayAndTime', displayFormat: 'd MMM yyyy, h:mm a' } },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'format',
          type: 'select',
          required: true,
          defaultValue: 'In person',
          options: ['In person', 'Online', 'Hybrid'].map((v) => ({ label: v, value: v })),
        },
        { name: 'venue', type: 'text', admin: { description: 'For example "Radisson Blu, Upper Hill" or "Zoom".' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'fee', type: 'number', label: 'Fee per person (KES)', min: 0, admin: { description: 'Leave empty if the training is free.' } },
        { name: 'cpdPoints', type: 'number', label: 'CPD points', min: 0 },
        { name: 'capacity', type: 'number', label: 'Seats available', min: 0 },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Full details',
      editor: articleEditor,
      admin: { description: 'Agenda, speakers, who should attend and anything else.' },
    },
    slugField(),
    {
      name: 'category',
      type: 'select',
      defaultValue: 'Workshop',
      options: ['Tax Breakfast', 'Compliance Forum', 'Workshop', 'Course', 'Webinar'].map((v) => ({ label: v, value: v })),
      admin: { position: 'sidebar' },
    },
    {
      name: 'registrationOpen',
      type: 'checkbox',
      defaultValue: true,
      label: 'Accept registrations through the website',
      admin: { position: 'sidebar' },
    },
  ],
}
