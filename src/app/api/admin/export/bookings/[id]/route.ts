import { isAdmin } from '@/lib/auth'
import { csv } from '@/lib/csv'
import { fmtDate } from '@/lib/format'
import { toSlug } from '@/lib/slug'
import { getTraining, listBookings } from '@/lib/trainings'

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return new Response('Not signed in', { status: 401 })
  const t = await getTraining(Number((await ctx.params).id))
  if (!t) return new Response('Not found', { status: 404 })
  const list = await listBookings(t.id)
  return csv(
    `bookings-${toSlug(t.title)}.csv`,
    ['Name', 'Organisation', 'Email', 'Phone', 'People', 'Status', 'Notes', 'Booked on'],
    list.map((b) => [b.name, b.organisation, b.email, b.phone, b.people, b.status, b.notes, fmtDate(b.created_at)]),
  )
}
