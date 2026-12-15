import config from '@payload-config'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

/** Lets signed-in editors see unpublished drafts. Visitors are simply sent to the page. */
export async function GET(req: Request) {
  const url = new URL(req.url)
  const raw = url.searchParams.get('path') || '/'
  const path = raw.startsWith('/') && !raw.startsWith('//') ? raw : '/'
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  if (user) (await draftMode()).enable()
  redirect(path)
}
