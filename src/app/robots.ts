import type { MetadataRoute } from 'next'
import { isDemo } from '@/lib/demo'
import { siteUrl } from '@/lib/siteUrl'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = await siteUrl()
  // The demo must never compete with the real website in search results.
  if (isDemo()) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/preview', '/revalidate'] }], sitemap: `${base}/sitemap.xml` }
}
