import type { GlobalConfig } from 'payload'
import { anyone, isLoggedIn } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  admin: {
    hideAPIURL: true,
    group: 'Website',
    description: 'The headline, numbers and highlights on the front page. Articles, trainings and services fill in automatically.',
    livePreview: { url: () => `${process.env.SERVER_URL || ''}/preview?path=/` },
  },
  access: { read: anyone, update: isLoggedIn },
  versions: { drafts: { autosave: { interval: 1500 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Top banner',
          fields: [
            { name: 'eyebrow', type: 'text', defaultValue: 'Audit · Tax · Advisory', label: 'Small line above the headline' },
            { name: 'headline', type: 'text', required: true, defaultValue: 'Elevating business.' },
            { name: 'headlineAccent', type: 'text', label: 'Headline, second line (shown in italics)', defaultValue: 'Empowering people.' },
            { name: 'intro', type: 'textarea', required: true },
            { name: 'heroImage', type: 'upload', relationTo: 'media', label: 'Banner image' },
          ],
        },
        {
          label: 'Numbers',
          fields: [
            {
              name: 'stats',
              type: 'array',
              maxRows: 4,
              labels: { singular: 'Number', plural: 'Numbers' },
              fields: [
                { type: 'row', fields: [{ name: 'value', type: 'text', required: true, admin: { description: 'e.g. 300+' } }, { name: 'label', type: 'text', required: true }] },
              ],
            },
          ],
        },
        {
          label: 'Why choose us',
          fields: [
            { name: 'whyTitle', type: 'text', defaultValue: 'Why organisations choose Ndakala' },
            {
              name: 'reasons',
              type: 'array',
              labels: { singular: 'Reason', plural: 'Reasons' },
              fields: [{ name: 'title', type: 'text', required: true }, { name: 'text', type: 'textarea', required: true }],
            },
          ],
        },
        {
          label: 'How we work',
          fields: [
            { name: 'approachTitle', type: 'text', defaultValue: 'A clear process, from first call to final report' },
            {
              name: 'approach',
              type: 'array',
              maxRows: 6,
              labels: { singular: 'Step', plural: 'Steps' },
              fields: [{ name: 'title', type: 'text', required: true }, { name: 'text', type: 'textarea', required: true }],
            },
          ],
        },
        {
          label: 'Testimonials',
          fields: [
            {
              name: 'testimonials',
              type: 'array',
              labels: { singular: 'Testimonial', plural: 'Testimonials' },
              fields: [
                { name: 'quote', type: 'textarea', required: true },
                { type: 'row', fields: [{ name: 'name', type: 'text', label: 'Name or role (optional)' }, { name: 'organisation', type: 'text', label: 'Organisation or service (optional)' }] },
              ],
            },
          ],
        },
        {
          label: 'Questions',
          fields: [
            {
              name: 'faqs',
              type: 'array',
              label: 'Frequently asked questions',
              labels: { singular: 'Question', plural: 'Questions' },
              fields: [{ name: 'question', type: 'text', required: true }, { name: 'answer', type: 'textarea', required: true }],
            },
          ],
        },
        {
          label: 'Praxity',
          fields: [
            { name: 'praxityTitle', type: 'text', defaultValue: 'An independent member of Praxity Global Alliance' },
            { name: 'praxityText', type: 'textarea' },
            {
              name: 'praxityStats',
              type: 'array',
              maxRows: 4,
              labels: { singular: 'Number', plural: 'Numbers' },
              fields: [{ type: 'row', fields: [{ name: 'value', type: 'text', required: true }, { name: 'label', type: 'text', required: true }] }],
            },
          ],
        },
      ],
    },
  ],
}
