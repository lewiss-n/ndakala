import type { MetadataRoute } from 'next'
import { people, services } from '@/content/firm'
import { practiceAreas } from '@/content/practice'
import { listArticles } from '@/lib/articles'
import { isOpen, listJobs } from '@/lib/jobs'
import { listTrainings } from '@/lib/trainings'
import { siteUrl } from '@/lib/siteUrl'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await siteUrl()
  const [articles, trainings, jobs] = await Promise.all([listArticles({ live: true }), listTrainings({ live: true }), listJobs({ live: true })])
  const page = (path: string, lastModified?: string | null) => ({ url: `${base}${path}`, lastModified: lastModified ? new Date(lastModified) : undefined })
  return [
    ...['', '/about', '/people', '/insights', '/trainings', '/careers'].map((p) => page(p)),
    ...services.map((s) => page(`/services/${s.slug}`)),
    ...practiceAreas.flatMap((a) => a.subs.map((s) => page(`/services/${a.service}/${s.slug}`))),
    ...people.filter((p) => p.bio).map((p) => page(`/people/${p.slug}`)),
    ...articles.map((a) => page(`/insights/${a.slug}`, a.updated_at)),
    ...trainings.map((t) => page(`/trainings/${t.slug}`)),
    ...jobs.filter(isOpen).map((j) => page(`/careers/${j.slug}`)),
  ]
}
