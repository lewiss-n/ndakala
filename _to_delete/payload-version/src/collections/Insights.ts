import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '../access'
import { articleEditor } from '../fields/richText'
import { slugField } from '../fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { previewUrl } from '../lib/previewUrl'
import { INSIGHT_CATEGORIES } from '../lib/labels'

export { INSIGHT_CATEGORIES }


export const Insights: CollectionConfig = {
  slug: 'insights',
  labels: { singular: 'Article', plural: 'Insights (blog)' },
  admin: {
    hideAPIURL: true,
    group: 'Website',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    description: 'Articles, tax alerts and firm news. Save as a draft while writing, then click Publish.',
    livePreview: { url: previewUrl('insights') },
    preview: (data) => previewUrl('insights')({ data }),
  },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  versions: { drafts: { autosave: { interval: 1500 }, schedulePublish: true }, maxPerDoc: 30 },
  defaultSort: '-publishedAt',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Headline' },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      maxLength: 260,
      label: 'Short summary',
      admin: { description: 'One or two sentences shown on article cards and in Google results.' },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Cover image',
      admin: { description: 'A wide image works best (roughly 16:9).' },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Article',
      editor: articleEditor,
    },
    slugField(),
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'tax',
      options: INSIGHT_CATEGORIES,
      admin: { position: 'sidebar' },
    },
    {
      name: 'authors',
      type: 'relationship',
      relationTo: 'people',
      hasMany: true,
      label: 'Written by',
      admin: { position: 'sidebar' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Publish date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } },
      hooks: {
        beforeChange: [({ value, siblingData }) => (!value && siblingData?._status === 'published' ? new Date() : value)],
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Feature on the homepage',
      admin: { position: 'sidebar' },
    },
  ],
}
