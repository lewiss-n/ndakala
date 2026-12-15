import 'server-only'
import { one, query } from './db'
import { uniqueSlug } from './articles'

export type Training = {
  id: number
  slug: string
  title: string
  kind: string
  summary: string
  body: string
  starts_at: string
  ends_at: string | null
  format: string
  venue: string
  fee: number
  cpd_points: number | null
  seats: number | null
  cover: string | null
  booking_open: boolean
  published: boolean
  booked?: number
  new_bookings?: number
}

export const TRAINING_KINDS = ['Tax Breakfast', 'Compliance Forum', 'Workshop', 'Training', 'Webinar', 'Course']
export const FORMATS = ['In person', 'Online', 'In person and online']

const COLS = `t.id, t.slug, t.title, t.kind, t.summary, t.body, t.starts_at::text, t.ends_at::text, t.format, t.venue, t.fee, t.cpd_points, t.seats, t.cover, t.booking_open, t.published,
  COALESCE((SELECT sum(people) FROM bookings b WHERE b.training_id = t.id AND b.status <> 'cancelled'), 0)::int AS booked,
  (SELECT count(*) FROM bookings b WHERE b.training_id = t.id AND b.status = 'new')::int AS new_bookings`

/** Has not finished yet. */
export const isUpcoming = (t: Pick<Training, 'starts_at' | 'ends_at'>) => new Date(t.ends_at || t.starts_at).getTime() >= Date.now() - 6 * 3600_000

export const spacesLeft = (t: Training) => (t.seats ? Math.max(0, t.seats - (t.booked ?? 0)) : null)

export const canBook = (t: Training) => t.booking_open && isUpcoming(t) && spacesLeft(t) !== 0

export const listTrainings = (opts: { live?: boolean } = {}) =>
  query<Training>(`SELECT ${COLS} FROM trainings t WHERE ($1::boolean IS NULL OR t.published = $1) ORDER BY t.starts_at DESC`, [opts.live ?? null])

export const getTraining = (id: number) => one<Training>(`SELECT ${COLS} FROM trainings t WHERE t.id = $1`, [id])
export const getLiveTraining = (slug: string) => one<Training>(`SELECT ${COLS} FROM trainings t WHERE t.slug = $1 AND t.published`, [slug])

export type TrainingInput = Omit<Training, 'id' | 'slug' | 'booked' | 'new_bookings'>

export async function saveTraining(input: TrainingInput, id?: number) {
  const slug = await uniqueSlug('trainings', input.title, id)
  const v = [slug, input.title, input.kind, input.summary, input.body, input.starts_at, input.ends_at, input.format, input.venue, input.fee, input.cpd_points, input.seats, input.cover, input.booking_open, input.published]
  if (id) {
    const row = await one<{ id: number }>(
      `UPDATE trainings SET slug = CASE WHEN published THEN slug ELSE $1 END, title=$2, kind=$3, summary=$4, body=$5, starts_at=$6, ends_at=$7, format=$8, venue=$9,
       fee=$10, cpd_points=$11, seats=$12, cover=$13, booking_open=$14, published=$15, updated_at=now() WHERE id=$16 RETURNING id`,
      [...v, id],
    )
    return row?.id
  }
  const row = await one<{ id: number }>(
    `INSERT INTO trainings (slug, title, kind, summary, body, starts_at, ends_at, format, venue, fee, cpd_points, seats, cover, booking_open, published)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING id`,
    v,
  )
  return row?.id
}

export const deleteTraining = (id: number) => query('DELETE FROM trainings WHERE id = $1', [id])

export type Booking = { id: number; training_id: number; name: string; email: string; phone: string; organisation: string; people: number; notes: string; status: 'new' | 'confirmed' | 'cancelled'; created_at: string; training_title?: string }

export const listBookings = (trainingId: number) =>
  query<Booking>(`SELECT id, training_id, name, email, phone, organisation, people, notes, status, created_at::text FROM bookings WHERE training_id = $1 ORDER BY created_at DESC`, [trainingId])

export const recentBookings = (limit = 5) =>
  query<Booking>(
    `SELECT b.id, b.training_id, b.name, b.email, b.phone, b.organisation, b.people, b.notes, b.status, b.created_at::text, t.title AS training_title
     FROM bookings b JOIN trainings t ON t.id = b.training_id ORDER BY b.created_at DESC LIMIT $1`,
    [limit],
  )

export async function addBooking(b: Omit<Booking, 'id' | 'status' | 'created_at'>) {
  return one<{ id: number }>(
    'INSERT INTO bookings (training_id, name, email, phone, organisation, people, notes) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id',
    [b.training_id, b.name, b.email, b.phone, b.organisation, b.people, b.notes],
  )
}

export const setBookingStatus = (id: number, status: Booking['status']) => query('UPDATE bookings SET status = $2 WHERE id = $1', [id, status])
