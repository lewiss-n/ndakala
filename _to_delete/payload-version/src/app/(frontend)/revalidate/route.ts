import { revalidateTag } from 'next/cache'
import { timingSafeEqual } from 'crypto'
import { CMS_TAG } from '@/hooks/revalidate'

/** Clears the website cache. Used by the seed script; protected by the PAYLOAD_SECRET. */
export async function POST(req: Request) {
  const given = Buffer.from(req.headers.get('x-revalidate-secret') || '')
  const secret = Buffer.from(process.env.PAYLOAD_SECRET || '')
  if (!secret.length || given.length !== secret.length || !timingSafeEqual(given, secret)) {
    return Response.json({ ok: false }, { status: 401 })
  }
  revalidateTag(CMS_TAG, { expire: 0 })
  return Response.json({ ok: true })
}
