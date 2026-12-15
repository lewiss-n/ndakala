import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/**
 * Every piece of website content is cached under one tag. When an editor saves,
 * publishes or deletes something, we expire that tag so the live site shows the
 * change on the very next visit, with no rebuild or redeploy.
 */
export const CMS_TAG = 'cms'

async function expire() {
  try {
    const { revalidateTag } = await import('next/cache')
    revalidateTag(CMS_TAG, { expire: 0 })
  } catch {
    // Running outside Next.js (for example the seed script): nothing to expire.
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc, req }) => {
  if (!req.context?.disableRevalidate) await expire()
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
  if (!req.context?.disableRevalidate) await expire()
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, req }) => {
  if (!req.context?.disableRevalidate) await expire()
  return doc
}
