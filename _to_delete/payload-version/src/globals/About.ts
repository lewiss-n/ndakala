import type { GlobalConfig } from 'payload'
import { anyone, isLoggedIn } from '../access'
import { articleEditor } from '../fields/richText'
import { revalidateGlobal } from '../hooks/revalidate'

export const About: GlobalConfig = {
  slug: 'about',
  label: 'About page',
  admin: {
    hideAPIURL: true,
    group: 'Website',
    livePreview: { url: () => `${process.env.SERVER_URL || ''}/preview?path=/` },
  },
  access: { read: anyone, update: isLoggedIn },
  versions: { drafts: { autosave: { interval: 1500 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'headline', type: 'text', required: true, defaultValue: 'Trusted advisers to organisations across East Africa' },
    { name: 'intro', type: 'textarea' },
    { name: 'story', type: 'richText', label: 'Our story', editor: articleEditor },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { type: 'row', fields: [{ name: 'mission', type: 'textarea' }, { name: 'vision', type: 'textarea' }] },
    {
      name: 'values',
      type: 'array',
      label: 'Core values',
      labels: { singular: 'Value', plural: 'Values' },
      fields: [{ name: 'title', type: 'text', required: true }, { name: 'text', type: 'textarea' }],
    },
  ],
}
