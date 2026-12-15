import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/siteUrl'
import { getInsights, getOpenVacancies, getPeople, getServices, getTrainings } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await siteUrl()
  const [services, insights, trainings, vacancies, people] = await Promise.all([getServices(), getInsights(500), getTrainings(), getOpenVacancies(), getPeople()])
  const page = (path: string, lastModified?: string | null) => ({ url: `${base}${path}`, lastModified: lastModified ? new Date(lastModified) : undefined })
  return [
    ...['', '/insights', '/trainings', '/careers'].map((p) => page(p)),
    ...services.map((s) => page(`/services/${s.slug}`, s.updatedAt)),
    ...insights.map((s) => page(`/insights/${s.slug}`, s.updatedAt)),
    ...trainings.map((s) => page(`/trainings/${s.slug}`, s.updatedAt)),
    ...vacancies.map((s) => page(`/careers/${s.slug}`, s.updatedAt)),
    ...people.filter((p) => p.bio).map((s) => page(`/people/${s.slug}`, s.updatedAt)),
  ]
}
