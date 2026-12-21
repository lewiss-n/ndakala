import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

/** Old WordPress addresses → new pages, so existing links and Google results keep working. */
const legacy: [string, string][] = [
  // Pages folded into the homepage
  ['/our-team', '/people'],
  ['/services', '/#services'],
  ['/sectors', '/#sectors'],
  ['/contact', '/#contact'],
  // Old WordPress pages
  ['/our-story', '/about'],
  ['/why-choose-us', '/about'],
  ['/advisory-team', '/people/advisory-board'],
  ['/partners', '/people/partners'],
  ['/technical-team', '/people/senior-management'],
  ['/audit-assurance', '/services/audit-and-assurance'],
  ['/tax-services', '/services/tax-advisory-and-compliance'],
  ['/advisory-services', '/services/it-and-advisory-services'],
  ['/consulting-services', '/services/consulting-services'],
  ['/blog', '/insights'],
  ['/tax-breakfast', '/trainings'],
  ['/tax-forum', '/trainings'],
  ['/tax-workshop', '/trainings'],
  ['/Events/:path*', '/trainings'],
  ['/gallery', '/'],
  ['/contacts', '/#contact'],
  ['/faqs', '/#questions'],
  ['/privacy-policy', '/privacy'],
]

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
]

const nextConfig: NextConfig = {
  // Docker runs the small "standalone" server; Vercel builds the site its own way.
  output: process.env.VERCEL ? undefined : 'standalone',
  // Shown next to the CV field. Vercel (the demo) accepts at most 4.5 MB per request.
  env: { NEXT_PUBLIC_MAX_CV_MB: process.env.VERCEL ? '4' : '8' },
  poweredByHeader: false,
  images: {
    localPatterns: [{ pathname: '/uploads/**' }, { pathname: '/people/**' }, { pathname: '/logos/**' }, { pathname: '/images/**' }],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // CVs can be up to 8 MB
    serverActions: { bodySizeLimit: '10mb' },
  },
  // Photo uploads in the admin panel go through /api/admin/upload
  serverExternalPackages: ['jsdom', 'sharp'],
  async redirects() {
    return legacy.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `${source}/`, destination, permanent: true },
    ]).filter((r, i, all) => all.findIndex((x) => x.source === r.source) === i)
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  turbopack: { root: path.resolve(dirname) },
}

export default nextConfig
