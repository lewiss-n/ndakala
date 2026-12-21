'use server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { deleteArticle, getArticle, saveArticle } from '@/lib/articles'
import { SESSION_COOKIE, changePassword, checkPassword, clientIp, createSessionToken, isRateLimited, isSecureRequest, rateLimit, requireAdmin } from '@/lib/auth'
import { IMAGE_RE } from '@/lib/files'
import { cleanHtml, textOf } from '@/lib/html'
import { deleteMessage, deleteSubscriber, setMessageStatus } from '@/lib/inbox'
import { DEPARTMENTS, JOB_TYPES, deleteJob, getJob, saveJob, setApplicationStatus } from '@/lib/jobs'
import { INSIGHT_CATEGORIES } from '@/lib/labels'
import { FORMATS, TRAINING_KINDS, deleteTraining, getTraining, saveTraining, setBookingStatus } from '@/lib/trainings'

export type FormState = { error?: string; fieldErrors?: Record<string, string>; ok?: string } | undefined

const str = (fd: FormData, k: string, max = 500) => String(fd.get(k) ?? '').trim().slice(0, max)
const DATE = /^\d{4}-\d{2}-\d{2}$/
const TIME = /^\d{2}:\d{2}$/
/** A date and time typed in Nairobi. */
const nairobi = (date: string, time: string) => new Date(`${date}T${time}:00+03:00`).toISOString()
const cover = (fd: FormData) => {
  const c = str(fd, 'cover', 80)
  // An uploaded photo, or one of the site’s own images (used by the articles added with the website)
  return IMAGE_RE.test(c) || /^\/images\/[a-z0-9/_-]+\.webp$/.test(c) ? c : null
}
const fail = (fieldErrors: Record<string, string>): FormState => ({ error: 'Please fix the highlighted fields.', fieldErrors })

// ---------- Sign in ----------

export async function loginAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const key = 'login:' + (await clientIp())
  if (await isRateLimited(key, 6)) return { error: 'Too many wrong attempts. Please wait 15 minutes and try again.' }
  if (!(await checkPassword(String(fd.get('password') ?? '')))) {
    await rateLimit(key, 6, 15 * 60_000)
    await new Promise((r) => setTimeout(r, 400))
    return { error: 'That password isn’t right.' }
  }
  ;(await cookies()).set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: await isSecureRequest(),
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
  redirect('/admin')
}

export async function logoutAction() {
  ;(await cookies()).delete(SESSION_COOKIE)
  redirect('/admin/login')
}

export async function passwordAction(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const current = String(fd.get('current') ?? '')
  const next = String(fd.get('next') ?? '')
  if (!(await checkPassword(current))) return fail({ current: 'That isn’t your current password.' })
  if (next.length < 10) return fail({ next: 'Use at least 10 characters.' })
  if (next !== String(fd.get('confirm') ?? '')) return fail({ confirm: 'The two new passwords don’t match.' })
  await changePassword(next)
  ;(await cookies()).set(SESSION_COOKIE, await createSessionToken(), { httpOnly: true, sameSite: 'lax', secure: await isSecureRequest(), path: '/', maxAge: 60 * 60 * 24 * 7 })
  return { ok: 'Password changed. Anyone else signed in has been signed out.' }
}

// ---------- Articles ----------

export async function saveArticleAction(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const id = Number(fd.get('id')) || undefined
  const publish = fd.get('intent') === 'publish'
  const title = str(fd, 'title', 200)
  const body = cleanHtml(String(fd.get('body') ?? '').slice(0, 400_000))
  const category = str(fd, 'category', 30)
  const date = str(fd, 'date', 10)
  const errors: Record<string, string> = {}
  if (title.length < 3) errors.title = 'Give the article a headline.'
  if (textOf(body).length < 20) errors.body = 'Write the article here before publishing.'
  if (!INSIGHT_CATEGORIES.some((c) => c.value === category)) errors.category = 'Choose a topic.'
  if (!DATE.test(date)) errors.date = 'Choose a date.'
  if (Object.keys(errors).length && (publish || errors.title)) return fail(errors)

  const existing = id ? await getArticle(id) : null
  let excerpt = str(fd, 'excerpt', 400)
  if (!excerpt) {
    const t = textOf(body)
    excerpt = t.length > 200 ? t.slice(0, t.lastIndexOf(' ', 200)) + '…' : t
  }
  // Keep the original time of day when the date hasn't changed, so the order of same-day articles stays put.
  const publishedAt = existing && existing.published_at.slice(0, 10) === date ? existing.published_at : nairobi(DATE.test(date) ? date : new Date().toISOString().slice(0, 10), '09:00')

  const saved = await saveArticle(
    { title, body, excerpt, cover: cover(fd), category: category || 'advisory', author: str(fd, 'author', 120), published: publish, published_at: publishedAt, featured: fd.get('featured') === 'on' },
    id,
  )
  if (!saved) return { error: 'The article couldn’t be saved. Please try again.' }
  redirect(`/admin/articles?saved=${encodeURIComponent(title)}&live=${publish ? 1 : 0}`)
}

export async function deleteArticleAction(fd: FormData) {
  await requireAdmin()
  await deleteArticle(Number(fd.get('id')))
  redirect('/admin/articles?deleted=1')
}

// ---------- Trainings ----------

export async function saveTrainingAction(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const id = Number(fd.get('id')) || undefined
  const publish = fd.get('intent') === 'publish'
  const title = str(fd, 'title', 200)
  const date = str(fd, 'date', 10)
  const start = str(fd, 'start', 5)
  const end = str(fd, 'end', 5)
  const endDate = str(fd, 'end_date', 10) || date
  const fee = Number(str(fd, 'fee', 12).replace(/[^\d]/g, '') || 0)
  const cpd = str(fd, 'cpd', 3)
  const seats = str(fd, 'seats', 5)
  const errors: Record<string, string> = {}
  if (title.length < 3) errors.title = 'Give the training a name.'
  if (!DATE.test(date)) errors.date = 'Choose the date.'
  if (!TIME.test(start)) errors.start = 'Choose the start time.'
  if (end && !TIME.test(end)) errors.end = 'Choose the end time, or leave it empty.'
  if (end && DATE.test(date) && TIME.test(start) && nairobi(endDate, end) <= nairobi(date, start)) errors.end = 'It must end after it starts.'
  if (cpd && !/^\d+$/.test(cpd)) errors.cpd = 'Enter a number, or leave it empty.'
  if (seats && !/^\d+$/.test(seats)) errors.seats = 'Enter a number, or leave it empty.'
  if (Object.keys(errors).length) return fail(errors)

  await saveTraining(
    {
      title,
      kind: TRAINING_KINDS.includes(str(fd, 'kind')) ? str(fd, 'kind') : 'Training',
      summary: str(fd, 'summary', 400),
      body: cleanHtml(String(fd.get('body') ?? '').slice(0, 200_000)),
      starts_at: nairobi(date, start),
      ends_at: end ? nairobi(endDate, end) : null,
      format: FORMATS.includes(str(fd, 'format')) ? str(fd, 'format') : 'In person',
      venue: str(fd, 'venue', 200),
      fee,
      cpd_points: cpd ? Number(cpd) : null,
      seats: seats && Number(seats) > 0 ? Number(seats) : null,
      cover: cover(fd),
      booking_open: fd.get('booking_open') === 'on',
      published: publish,
    },
    id,
  )
  redirect(`/admin/trainings?saved=${encodeURIComponent(title)}&live=${publish ? 1 : 0}`)
}

export async function deleteTrainingAction(fd: FormData) {
  await requireAdmin()
  await deleteTraining(Number(fd.get('id')))
  redirect('/admin/trainings?deleted=1')
}

export async function bookingStatusAction(fd: FormData) {
  await requireAdmin()
  const status = str(fd, 'status') as 'new' | 'confirmed' | 'cancelled'
  if (['new', 'confirmed', 'cancelled'].includes(status)) await setBookingStatus(Number(fd.get('id')), status)
  const t = await getTraining(Number(fd.get('training')))
  redirect(t ? `/admin/trainings/${t.id}/bookings` : '/admin/trainings')
}

// ---------- Jobs ----------

export async function saveJobAction(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const id = Number(fd.get('id')) || undefined
  const publish = fd.get('intent') === 'publish'
  const title = str(fd, 'title', 200)
  const closes = str(fd, 'closes_on', 10)
  const body = cleanHtml(String(fd.get('body') ?? '').slice(0, 200_000))
  const errors: Record<string, string> = {}
  if (title.length < 3) errors.title = 'Give the job a title.'
  if (!DATE.test(closes)) errors.closes_on = 'Choose the last day to apply.'
  if (publish && textOf(body).length < 20) errors.body = 'Describe the role before publishing.'
  if (Object.keys(errors).length) return fail(errors)

  await saveJob(
    {
      title,
      department: DEPARTMENTS.includes(str(fd, 'department')) ? str(fd, 'department') : '',
      location: str(fd, 'location', 80) || 'Nairobi',
      job_type: JOB_TYPES.includes(str(fd, 'job_type')) ? str(fd, 'job_type') : 'Full-time',
      summary: str(fd, 'summary', 400),
      body,
      closes_on: closes,
      published: publish,
    },
    id,
  )
  redirect(`/admin/jobs?saved=${encodeURIComponent(title)}&live=${publish ? 1 : 0}`)
}

export async function deleteJobAction(fd: FormData) {
  await requireAdmin()
  await deleteJob(Number(fd.get('id')))
  redirect('/admin/jobs?deleted=1')
}

export async function applicationStatusAction(fd: FormData) {
  await requireAdmin()
  const status = str(fd, 'status') as 'new' | 'shortlisted' | 'not-suitable'
  if (['new', 'shortlisted', 'not-suitable'].includes(status)) await setApplicationStatus(Number(fd.get('id')), status)
  const j = await getJob(Number(fd.get('job')))
  redirect(j ? `/admin/jobs/${j.id}/applications` : '/admin/jobs')
}

// ---------- Messages ----------

export async function messageStatusAction(fd: FormData) {
  await requireAdmin()
  await setMessageStatus(Number(fd.get('id')), fd.get('status') === 'done' ? 'done' : 'new')
  redirect('/admin/messages')
}

export async function deleteMessageAction(fd: FormData) {
  await requireAdmin()
  await deleteMessage(Number(fd.get('id')))
  redirect('/admin/messages')
}

export async function deleteSubscriberAction(fd: FormData) {
  await requireAdmin()
  await deleteSubscriber(Number(fd.get('id')))
  redirect('/admin/messages?tab=subscribers')
}
