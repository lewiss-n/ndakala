import type { CollectionConfig } from 'payload'
import { anyone, isLoggedIn } from '../access'
import { slugField } from '../fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const Sectors: CollectionConfig = {
  slug: 'sectors',
  labels: { singular: 'Sector', plural: 'Sectors' },
  admin: {
    hideAPIURL: true,
    group: 'Website',
    useAsTitle: 'title',
    defaultColumns: ['title', 'order'],
    description: 'Industries the firm serves.',
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'summary', type: 'textarea' },
    {
      name: 'clients',
      type: 'array',
      label: 'Types of organisation',
      labels: { singular: 'Type', plural: 'Types' },
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    slugField(),
    { name: 'order', type: 'number', defaultValue: 10, label: 'Display order', admin: { position: 'sidebar' } },
  ],
}
