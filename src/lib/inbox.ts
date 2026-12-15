import 'server-only'
import { one, query } from './db'

export type Message = { id: number; name: string; email: string; phone: string; organisation: string; service: string; message: string; status: 'new' | 'done'; created_at: string }

export const listMessages = (limit = 300) =>
  query<Message>('SELECT id, name, email, phone, organisation, service, message, status, created_at::text FROM messages ORDER BY created_at DESC LIMIT $1', [limit])

export const addMessage = (m: Omit<Message, 'id' | 'status' | 'created_at'>) =>
  one<{ id: number }>('INSERT INTO messages (name, email, phone, organisation, service, message) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id', [m.name, m.email, m.phone, m.organisation, m.service, m.message])

export const setMessageStatus = (id: number, status: Message['status']) => query('UPDATE messages SET status = $2 WHERE id = $1', [id, status])
export const deleteMessage = (id: number) => query('DELETE FROM messages WHERE id = $1', [id])

export const listSubscribers = () => query<{ id: number; email: string; created_at: string }>('SELECT id, email, created_at::text FROM subscribers ORDER BY created_at DESC')
export const addSubscriber = (email: string) => query('INSERT INTO subscribers (email) VALUES ($1) ON CONFLICT (email) DO NOTHING', [email])
export const deleteSubscriber = (id: number) => query('DELETE FROM subscribers WHERE id = $1', [id])

/** Numbers for the dashboard and the sidebar badges. */
export async function counts() {
  const r = await one<{ bookings: number; applications: number; messages: number; articles: number; trainings: number; jobs: number }>(`SELECT
    (SELECT count(*) FROM bookings WHERE status = 'new')::int AS bookings,
    (SELECT count(*) FROM applications WHERE status = 'new')::int AS applications,
    (SELECT count(*) FROM messages WHERE status = 'new')::int AS messages,
    (SELECT count(*) FROM articles WHERE published)::int AS articles,
    (SELECT count(*) FROM trainings WHERE published AND COALESCE(ends_at, starts_at) >= now())::int AS trainings,
    (SELECT count(*) FROM jobs WHERE published AND closes_on >= current_date)::int AS jobs`)
  return r ?? { bookings: 0, applications: 0, messages: 0, articles: 0, trainings: 0, jobs: 0 }
}

export async function galleryPhotos() {
  const rows = await query<{ forum: string; filename: string }>('SELECT forum, filename FROM gallery ORDER BY forum, sort, id')
  const map = new Map<string, string[]>()
  for (const r of rows) map.set(r.forum, [...(map.get(r.forum) || []), r.filename])
  return map
}
