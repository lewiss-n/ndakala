import type { GlobalConfig } from 'payload'
import { anyone, isLoggedIn } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Contact details & footer',
  admin: {
    hideAPIURL: true, group: 'Settings', description: 'Phone numbers, emails, offices and social links used across the website.' },
  access: { read: anyone, update: isLoggedIn },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'offices',
      type: 'array',
      labels: { singular: 'Office', plural: 'Offices' },
      fields: [
        { type: 'row', fields: [{ name: 'country', type: 'text', required: true }, { name: 'city', type: 'text', required: true }] },
        { name: 'address', type: 'textarea', required: true },
        { type: 'row', fields: [{ name: 'phone', type: 'text' }, { name: 'email', type: 'email' }] },
        { name: 'mapLink', type: 'text', label: 'Google Maps link' },
      ],
    },
    {
      name: 'whatsapp',
      type: 'text',
      label: 'WhatsApp number',
      admin: { description: 'International format without spaces or +, e.g. 254792605909. Leave empty to hide the WhatsApp button.' },
    },
    {
      name: 'social',
      type: 'group',
      label: 'Social media links',
      fields: [
        { type: 'row', fields: [{ name: 'linkedin', type: 'text', label: 'LinkedIn' }, { name: 'x', type: 'text', label: 'X (Twitter)' }] },
        { type: 'row', fields: [{ name: 'facebook', type: 'text' }, { name: 'instagram', type: 'text' }, { name: 'tiktok', type: 'text', label: 'TikTok' }] },
      ],
    },
    {
      name: 'memberships',
      type: 'array',
      label: 'Memberships & accreditations',
      admin: { description: 'Logos shown in the trust bar, e.g. Praxity, ICPAK, CPA Uganda.' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'logo', type: 'upload', relationTo: 'media' },
      ],
    },
      {
      name: 'forums',
      type: 'array',
      label: 'Forums & events (photo galleries)',
      admin: { description: 'Recurring events such as the Tax Breakfast Forum. Shown on the homepage and Trainings page with their photos.' },
      labels: { singular: 'Forum', plural: 'Forums' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'summary', type: 'textarea' },
        { name: 'photos', type: 'upload', relationTo: 'media', hasMany: true },
      ],
    },
    {
      name: 'contentVersion',
      type: 'number',
      defaultValue: 0,
      admin: { hidden: true },
    },
  ],
}
