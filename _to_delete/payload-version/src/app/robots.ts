import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/siteUrl'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = await siteUrl()
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/preview', '/revalidate'] }], sitemap: `${base}/sitemap.xml` }
}
