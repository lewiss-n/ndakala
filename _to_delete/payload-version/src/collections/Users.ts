import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminField, isLoggedIn } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Team login', plural: 'Team logins' },
  auth: { tokenExpiration: 60 * 60 * 12 },
  admin: {
    hideAPIURL: true,
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Settings',
    description: 'People who can sign in to this admin panel.',
  },
  access: {
    read: isLoggedIn,
    create: isAdmin,
    delete: isAdmin,
    update: ({ req, id }) => req.user?.role === 'admin' || req.user?.id === id,
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      saveToJWT: true,
      access: { update: isAdminField },
      options: [
        { label: 'Administrator (can manage logins)', value: 'admin' },
        { label: 'Editor (content and inbox only)', value: 'editor' },
      ],
    },
  ],
}
