import { isAdmin } from '@/lib/auth'
import { csv } from '@/lib/csv'
import { fmtDate } from '@/lib/format'
import { listSubscribers } from '@/lib/inbox'

export async function GET() {
  if (!(await isAdmin())) return new Response('Not signed in', { status: 401 })
  const list = await listSubscribers()
  return csv('newsletter-subscribers.csv', ['Email', 'Signed up on'], list.map((s) => [s.email, fmtDate(s.created_at)]))
}
