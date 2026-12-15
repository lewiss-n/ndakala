import 'server-only'
import config from '@payload-config'
import { draftMode } from 'next/headers'
import { unstable_cache } from 'next/cache'
import { getPayload, type Where } from 'payload'
import { CMS_TAG } from '../hooks/revalidate'

export const payloadClient = () => getPayload({ config })

/**
 * Runs a CMS query, cached until an editor changes something.
 * In preview mode (an editor viewing drafts) it always reads fresh data, drafts included.
 */
async function cached<T>(key: string, fn: (draft: boolean) => Promise<T>): Promise<T> {
  const { isEnabled } = await draftMode()
  if (isEnabled) return fn(true)
  return unstable_cache(() => fn(false), [key], { tags: [CMS_TAG], revalidate: 3600 })()
}

const now = () => new Date().toISOString()

export const getSettings = () =>
  cached('settings', async () => (await payloadClient()).findGlobal({ slug: 'site-settings', depth: 1 }))

export const getHomepage = () =>
  cached('homepage', async (draft) => (await payloadClient()).findGlobal({ slug: 'homepage', depth: 1, draft }))

export const getAbout = () =>
  cached('about', async (draft) => (await payloadClient()).findGlobal({ slug: 'about', depth: 1, draft }))

export const getServices = () =>
  cached('services', async () => (await (await payloadClient()).find({ collection: 'services', sort: 'order', limit: 50, depth: 1 })).docs)

export const getService = (slug: string) =>
  cached(`service:${slug}`, async () => {
    const r = await (await payloadClient()).find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, depth: 2 })
    return r.docs[0] ?? null
  })

export const getSectors = () =>
  cached('sectors', async () => (await (await payloadClient()).find({ collection: 'sectors', sort: 'order', limit: 50 })).docs)

export const getPeople = () =>
  cached('people', async () => (await (await payloadClient()).find({ collection: 'people', sort: 'order', limit: 200, depth: 1 })).docs)

export const getPerson = (slug: string) =>
  cached(`person:${slug}`, async () => {
    const r = await (await payloadClient()).find({ collection: 'people', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
    return r.docs[0] ?? null
  })

const publishedWhere = (draft: boolean): Where => (draft ? {} : { _status: { equals: 'published' } })

export const getInsights = (limit = 60) =>
  cached(`insights:${limit}`, async (draft) =>
    (
      await (await payloadClient()).find({
        collection: 'insights',
        where: publishedWhere(draft),
        sort: '-publishedAt',
        limit,
        depth: 1,
        draft,
      })
    ).docs,
  )

export const getInsight = (slug: string) =>
  cached(`insight:${slug}`, async (draft) => {
    const r = await (await payloadClient()).find({
      collection: 'insights',
      where: { and: [{ slug: { equals: slug } }, publishedWhere(draft)] },
      limit: 1,
      depth: 2,
      draft,
    })
    return r.docs[0] ?? null
  })

export const getOpenVacancies = () =>
  cached('vacancies:open', async (draft) =>
    (
      await (await payloadClient()).find({
        collection: 'vacancies',
        where: { and: [publishedWhere(draft), { closingDate: { greater_than_equal: new Date(new Date().setHours(0, 0, 0, 0)).toISOString() } }] },
        sort: 'closingDate',
        limit: 100,
        draft,
      })
    ).docs,
  )

export const getVacancy = (slug: string) =>
  cached(`vacancy:${slug}`, async (draft) => {
    const r = await (await payloadClient()).find({
      collection: 'vacancies',
      where: { and: [{ slug: { equals: slug } }, publishedWhere(draft)] },
      limit: 1,
      draft,
    })
    return r.docs[0] ?? null
  })

export const getTrainings = () =>
  cached('trainings', async (draft) =>
    (
      await (await payloadClient()).find({
        collection: 'trainings',
        where: publishedWhere(draft),
        sort: 'startDate',
        limit: 200,
        depth: 1,
        draft,
      })
    ).docs,
  )

export const getTraining = (slug: string) =>
  cached(`training:${slug}`, async (draft) => {
    const r = await (await payloadClient()).find({
      collection: 'trainings',
      where: { and: [{ slug: { equals: slug } }, publishedWhere(draft)] },
      limit: 1,
      depth: 1,
      draft,
    })
    return r.docs[0] ?? null
  })

/** Upcoming = has not ended yet. The comparison runs on each request so nothing goes stale. */
export const isUpcoming = (t: { startDate: string; endDate?: string | null }) => new Date(t.endDate || t.startDate) >= new Date(now())

export const getLogos = () =>
  cached('logos', async () => (await (await payloadClient()).find({ collection: 'logos', sort: 'order', limit: 300, depth: 1 })).docs)
