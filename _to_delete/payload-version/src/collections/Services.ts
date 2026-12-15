import type { CollectionConfig } from 'payload'
import { anyone, isLoggedIn } from '../access'
import { articleEditor } from '../fields/richText'
import { slugField } from '../fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  admin: {
    hideAPIURL: true,
    group: 'Website',
    useAsTitle: 'title',
    defaultColumns: ['title', 'order'],
    description: 'The firm’s service lines. Each one gets its own page.',
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'summary', type: 'textarea', required: true, maxLength: 240, admin: { description: 'Shown on service cards.' } },
    {
      name: 'offerings',
      type: 'array',
      label: 'What’s included',
      labels: { singular: 'Item', plural: 'Items' },
      admin: { description: 'The specific services under this line, e.g. "Statutory audit".' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
      ],
    },
    { name: 'content', type: 'richText', label: 'Page text', editor: articleEditor },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'leads', type: 'relationship', relationTo: 'people', hasMany: true, label: 'Contact people' },
    slugField(),
    { name: 'order', type: 'number', defaultValue: 10, label: 'Display order', admin: { position: 'sidebar' } },
  ],
}
