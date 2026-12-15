import type { CollectionConfig } from 'payload'
import { anyone, isLoggedIn } from '../access'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const Logos: CollectionConfig = {
  slug: 'logos',
  labels: { singular: 'Logo', plural: 'Client & partner logos' },
  admin: {
    hideAPIURL: true,
    group: 'Website',
    useAsTitle: 'name',
    defaultColumns: ['name', 'kind', 'order'],
    description: 'Client logos scroll across the homepage. Partner and regulator logos appear under "Partnerships".',
    listSearchableFields: ['name'],
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Organisation name' },
    { name: 'logo', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'client',
      label: 'Show as',
      options: [
        { label: 'Client', value: 'client' },
        { label: 'Partner, regulator or professional body', value: 'partner' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'website', type: 'text', label: 'Website (optional)' },
    { name: 'order', type: 'number', defaultValue: 100, label: 'Display order', admin: { position: 'sidebar', description: 'Lower numbers show first.' } },
  ],
}
