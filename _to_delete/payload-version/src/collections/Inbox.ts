import path from 'path'
import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'
import { notifyFirm } from '../hooks/notify'

const status = {
  name: 'status',
  type: 'select' as const,
  defaultValue: 'new',
  options: [
    { label: 'New', value: 'new' },
    { label: 'In progress', value: 'in-progress' },
    { label: 'Done', value: 'done' },
  ],
  admin: { position: 'sidebar' as const },
}

const notes = {
  name: 'notes',
  type: 'textarea' as const,
  label: 'Internal notes',
  admin: { position: 'sidebar' as const, description: 'Only visible to your team.' },
}

/** Website visitors never write here directly: the site's server saves submissions on their behalf. */
const inboxAccess = { read: isLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn }

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  admin: {
    hideAPIURL: true,
    group: 'Inbox',
    useAsTitle: 'name',
    defaultColumns: ['name', 'organisation', 'service', 'status', 'createdAt'],
    description: 'Messages sent through the contact form.',
  },
  access: inboxAccess,
  defaultSort: '-createdAt',
  hooks: {
    afterChange: [
      notifyFirm(
        (d) => ({
          subject: `New enquiry from ${d.name}`,
          lines: [['Name', d.name], ['Email', d.email], ['Phone', d.phone], ['Organisation', d.organisation], ['Interested in', d.service], ['Message', d.message]],
        }),
        'enquiries',
      ),
    ],
  },
  fields: [
    { type: 'row', fields: [{ name: 'name', type: 'text', required: true }, { name: 'organisation', type: 'text' }] },
    { type: 'row', fields: [{ name: 'email', type: 'email', required: true }, { name: 'phone', type: 'text' }] },
    { name: 'service', type: 'text', label: 'Interested in' },
    { name: 'message', type: 'textarea', required: true },
    status,
    notes,
  ],
}

export const ApplicationFiles: CollectionConfig = {
  slug: 'application-files',
  labels: { singular: 'CV file', plural: 'CV files' },
  admin: {
    hideAPIURL: true, group: 'Inbox', hidden: true },
  access: inboxAccess,
  upload: {
    staticDir: process.env.PRIVATE_DIR || path.resolve(process.cwd(), 'private-uploads'),
    mimeTypes: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  },
  fields: [],
}

export const Applications: CollectionConfig = {
  slug: 'applications',
  labels: { singular: 'Job application', plural: 'Job applications' },
  admin: {
    hideAPIURL: true,
    group: 'Inbox',
    useAsTitle: 'name',
    defaultColumns: ['name', 'vacancy', 'status', 'createdAt'],
    description: 'Applications sent through the careers page. Click one to download the CV.',
  },
  access: inboxAccess,
  defaultSort: '-createdAt',
  hooks: {
    afterChange: [
      notifyFirm(
        (d) => ({
          subject: `New job application from ${d.name}`,
          lines: [['Name', d.name], ['Email', d.email], ['Phone', d.phone]],
        }),
        'applications',
      ),
    ],
  },
  fields: [
    { name: 'vacancy', type: 'relationship', relationTo: 'vacancies', required: true, label: 'Position' },
    { type: 'row', fields: [{ name: 'name', type: 'text', required: true }, { name: 'phone', type: 'text' }] },
    { name: 'email', type: 'email', required: true },
    { name: 'linkedin', type: 'text', label: 'LinkedIn' },
    { name: 'cv', type: 'upload', relationTo: 'application-files', required: true, label: 'CV' },
    { name: 'coverNote', type: 'textarea', label: 'Cover note' },
    status,
    notes,
  ],
}

export const Registrations: CollectionConfig = {
  slug: 'registrations',
  labels: { singular: 'Training registration', plural: 'Training registrations' },
  admin: {
    hideAPIURL: true,
    group: 'Inbox',
    useAsTitle: 'name',
    defaultColumns: ['name', 'organisation', 'training', 'attendees', 'status', 'createdAt'],
    description: 'Sign-ups for trainings and events. Use the list filters to see one training’s attendees.',
  },
  access: inboxAccess,
  defaultSort: '-createdAt',
  hooks: {
    afterChange: [
      notifyFirm(
        (d) => ({
          subject: `New training registration from ${d.name}`,
          lines: [['Name', d.name], ['Organisation', d.organisation], ['Email', d.email], ['Phone', d.phone], ['Attendees', String(d.attendees ?? 1)]],
        }),
        'registrations',
      ),
    ],
  },
  fields: [
    { name: 'training', type: 'relationship', relationTo: 'trainings', required: true },
    { type: 'row', fields: [{ name: 'name', type: 'text', required: true }, { name: 'organisation', type: 'text' }] },
    { type: 'row', fields: [{ name: 'email', type: 'email', required: true }, { name: 'phone', type: 'text' }] },
    { name: 'attendees', type: 'number', defaultValue: 1, min: 1, label: 'Number of attendees' },
    { name: 'message', type: 'textarea', label: 'Notes from the registrant' },
    status,
    notes,
  ],
}

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  labels: { singular: 'Subscriber', plural: 'Newsletter subscribers' },
  admin: {
    hideAPIURL: true,
    group: 'Inbox',
    useAsTitle: 'email',
    defaultColumns: ['email', 'createdAt'],
    description: 'People who signed up for insights and tax alerts. Export the list from the menu at the top right.',
  },
  access: inboxAccess,
  defaultSort: '-createdAt',
  fields: [{ name: 'email', type: 'email', required: true, unique: true }],
}
