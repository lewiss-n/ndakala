import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Insights } from './collections/Insights'
import { Logos } from './collections/Logos'
import { Applications, ApplicationFiles, Enquiries, Registrations, Subscribers } from './collections/Inbox'
import { Media } from './collections/Media'
import { People } from './collections/People'
import { Sectors } from './collections/Sectors'
import { Services } from './collections/Services'
import { Trainings } from './collections/Trainings'
import { Users } from './collections/Users'
import { Vacancies } from './collections/Vacancies'
import { About } from './globals/About'
import { Homepage } from './globals/Homepage'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * Optional public address, e.g. https://ndakalaadvisory.co.ke (set it once the domain is connected).
 * Leave empty and the site works on any address: http://localhost:3000, http://VPS-IP:3000, or the domain.
 */
const serverURL = process.env.SERVER_URL?.replace(/\/$/, '') || undefined

const email = process.env.SMTP_HOST
  ? nodemailerAdapter({
      defaultFromAddress: process.env.EMAIL_FROM || 'website@ndakalaadvisory.co.ke',
      defaultFromName: 'Ndakala Advisory Website',
      transportOptions: {
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      },
    })
  : undefined

export default buildConfig({
  ...(serverURL ? { serverURL, cors: [serverURL], csrf: [serverURL] } : {}),
  admin: {
    user: Users.slug,
    avatar: 'default',
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' · Ndakala Admin',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/brand/mark.svg' }],
    },
    components: {
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Logo#Icon',
      },
      beforeDashboard: ['/components/admin/Dashboard#Dashboard'],
    },
    livePreview: {
      breakpoints: [
        { label: 'Phone', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 834, height: 1112 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
    dateFormat: 'd MMM yyyy',
  },
  collections: [Insights, Trainings, Vacancies, Services, Sectors, People, Logos, Enquiries, Applications, Registrations, Subscribers, Media, ApplicationFiles, Users],
  globals: [Homepage, About, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    migrationDir: path.resolve(dirname, 'migrations'),
    prodMigrations: migrations,
    push: false,
  }),
  email,
  sharp,
  onInit: async (payload) => {
    // Fill an empty website with the firm's content the first time the server starts.
    // Skipped for command-line tools (migrations, the seed script calls it itself).
    const isServer = process.env.NEXT_RUNTIME === 'nodejs' || process.argv.some((a) => a.endsWith('server.js'))
    if (process.env.AUTO_POPULATE === 'false' || !isServer) return
    const { populateOnce } = await import('./seed/populate')
    void populateOnce(payload)
  },
  jobs: {
    // Runs scheduled publishing ("Publish on a date") inside the app container.
    autoRun: [{ cron: '* * * * *', queue: 'default' }],
    shouldAutoRun: () => process.env.NODE_ENV === 'production',
  },
  plugins: [
    seoPlugin({
      collections: ['insights', 'trainings', 'vacancies', 'services'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => `${(doc as { title?: string }).title ?? ''} | Ndakala Advisory`,
      generateDescription: ({ doc }) => {
        const d = doc as { excerpt?: string; summary?: string }
        return d.excerpt || d.summary || ''
      },
    }),
  ],
})
