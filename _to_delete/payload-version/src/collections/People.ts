import type { CollectionConfig } from 'payload'
import { anyone, isLoggedIn } from '../access'
import { simpleEditor } from '../fields/richText'
import { slugField } from '../fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const PEOPLE_GROUPS = [
  { label: 'Advisory Board', value: 'board' },
  { label: 'Partners', value: 'partners' },
  { label: 'Technical Team', value: 'technical' },
  { label: 'Our People', value: 'people' },
]

export const People: CollectionConfig = {
  slug: 'people',
  labels: { singular: 'Person', plural: 'People' },
  admin: {
    hideAPIURL: true,
    group: 'Website',
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'group', 'order'],
    description: 'Board members, partners and staff shown on the People page. Drag-free ordering: lower numbers show first.',
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { description: 'Without titles, e.g. "Noah Ndakala".' } },
        { name: 'honorific', type: 'text', label: 'Title before name', admin: { description: 'e.g. "CPA" (optional).' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'role', type: 'text', required: true, label: 'Position', admin: { description: 'e.g. "Managing Partner".' } },
        { name: 'credentials', type: 'text', admin: { description: 'e.g. "CPA, CS, MBA, B.Com".' } },
      ],
    },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'bio', type: 'richText', label: 'Biography', editor: simpleEditor },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'linkedin', type: 'text', label: 'LinkedIn link' },
      ],
    },
    slugField('name'),
    { name: 'group', type: 'select', required: true, defaultValue: 'people', options: PEOPLE_GROUPS, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 50, label: 'Display order', admin: { position: 'sidebar' } },
    { name: 'office', type: 'select', defaultValue: 'Nairobi', options: ['Nairobi', 'Kampala'].map((v) => ({ label: v, value: v })), admin: { position: 'sidebar' } },
  ],
}
