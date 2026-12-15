import { importFromWordPress } from '@/lib/wordpress'
import { ready } from '@/lib/db'

/**
 * Vercel only (see vercel.json): copies the old WordPress articles and event photos once.
 * On the VPS the same copy runs by itself at start-up, so this address isn't needed there.
 * Vercel Cron calls it with the CRON_SECRET; it can also be run by hand from the project's
 * Settings › Cron Jobs page. After the first success it does nothing.
 */
export const dynamic = 'force-dynamic'
export const maxDuration = 300

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) return new Response('Not found', { status: 404 })
  await ready()
  return Response.json({ result: await importFromWordPress() })
}
