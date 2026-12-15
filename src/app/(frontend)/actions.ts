'use server'
import { clientIp, rateLimit } from '@/lib/auth'
import { saveCv } from '@/lib/files'
import { addMessage, addSubscriber } from '@/lib/inbox'
import { addApplication, getJob, isOpen } from '@/lib/jobs'
import { notifyFirm } from '@/lib/mail'
import { addBooking, canBook, getTraining, spacesLeft } from '@/lib/trainings'
import { fmtDate, fmtTime } from '@/lib/format'

export type FormState = { ok: boolean; error?: string; message?: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const str = (fd: FormData, k: string, max = 2000) => String(fd.get(k) ?? '').trim().slice(0, max)
const first = (name: string) => name.split(' ')[0]

/** Bots fill in the hidden "website" field; people never see it. At most 8 sends per visitor per 10 minutes. */
async function guard(fd: FormData): Promise<FormState | null> {
  if (str(fd, 'website')) return { ok: true }
  if (!(await rateLimit(`form:${await clientIp()}`, 8, 10 * 60_000))) {
    return { ok: false, error: 'You have sent several forms in a short time. Please try again in a few minutes.' }
  }
  return null
}

const OOPS = 'Something went wrong on our side. Please email info@ndakalaadvisory.co.ke instead.'

export async function sendEnquiry(_: FormState, fd: FormData): Promise<FormState> {
  const stop = await guard(fd)
  if (stop) return stop
  const m = {
    name: str(fd, 'name', 120),
    email: str(fd, 'email', 200),
    phone: str(fd, 'phone', 40),
    organisation: str(fd, 'organisation', 160),
    service: str(fd, 'service', 120),
    message: str(fd, 'message', 5000),
  }
  if (!m.name || !EMAIL.test(m.email) || m.message.length < 5) return { ok: false, error: 'Please add your name, a valid email address and a short message.' }
  try {
    await addMessage(m)
    await notifyFirm(`New message from ${m.name}`, [`${m.name}${m.organisation ? `, ${m.organisation}` : ''}`, m.email, m.phone, m.service && `About: ${m.service}`, '', m.message], m.email)
    return { ok: true, message: `Thank you, ${first(m.name)}. A member of our team will get back to you within one working day.` }
  } catch (e) {
    console.error('[contact]', e)
    return { ok: false, error: OOPS }
  }
}

export async function subscribe(_: FormState, fd: FormData): Promise<FormState> {
  const stop = await guard(fd)
  if (stop) return stop
  const email = str(fd, 'email', 200).toLowerCase()
  if (!EMAIL.test(email)) return { ok: false, error: 'Please enter a valid email address.' }
  try {
    await addSubscriber(email)
    return { ok: true, message: 'You’re subscribed. Watch your inbox for our next insight.' }
  } catch {
    return { ok: false, error: 'We couldn’t subscribe you just now. Please try again.' }
  }
}

export async function applyForJob(_: FormState, fd: FormData): Promise<FormState> {
  const stop = await guard(fd)
  if (stop) return stop
  const job = await getJob(Number(fd.get('job')))
  if (!job || !job.published || !isOpen(job)) return { ok: false, error: 'This role is no longer taking applications.' }
  const a = {
    name: str(fd, 'name', 120),
    email: str(fd, 'email', 200),
    phone: str(fd, 'phone', 40),
    linkedin: str(fd, 'linkedin', 300),
    note: str(fd, 'note', 5000),
  }
  if (!a.name || !EMAIL.test(a.email)) return { ok: false, error: 'Please add your name and a valid email address.' }
  const cv = fd.get('cv')
  if (!(cv instanceof File) || !cv.size) return { ok: false, error: 'Please attach your CV.' }
  let cvFile: string
  try {
    cvFile = await saveCv(cv)
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'We couldn’t read your CV. Please try another file.' }
  }
  try {
    await addApplication({ job_id: job.id, ...a, cv_file: cvFile, cv_name: cv.name.slice(0, 200) })
    await notifyFirm(`New application: ${job.title}`, [`${a.name} applied for ${job.title}.`, a.email, a.phone, a.note && `\n${a.note}`], a.email)
    return { ok: true, message: `Thank you, ${first(a.name)}. We’ve received your application for ${job.title} and will be in touch if you are shortlisted.` }
  } catch (e) {
    console.error('[apply]', e)
    return { ok: false, error: OOPS }
  }
}

export async function bookTraining(_: FormState, fd: FormData): Promise<FormState> {
  const stop = await guard(fd)
  if (stop) return stop
  const t = await getTraining(Number(fd.get('training')))
  if (!t || !t.published || !canBook(t)) return { ok: false, error: 'Booking for this training has closed.' }
  const b = {
    name: str(fd, 'name', 120),
    email: str(fd, 'email', 200),
    phone: str(fd, 'phone', 40),
    organisation: str(fd, 'organisation', 160),
    people: Math.min(50, Math.max(1, Math.round(Number(fd.get('people')) || 1))),
    notes: str(fd, 'notes', 2000),
  }
  if (!b.name || !EMAIL.test(b.email)) return { ok: false, error: 'Please add your name and a valid email address.' }
  const left = spacesLeft(t)
  if (left !== null && b.people > left) return { ok: false, error: `Only ${left} place${left === 1 ? '' : 's'} left. Please book fewer people.` }
  try {
    await addBooking({ training_id: t.id, ...b })
    const when = `${fmtDate(t.starts_at, { weekday: 'long', day: 'numeric', month: 'long' })} at ${fmtTime(t.starts_at)}`
    await notifyFirm(`New booking: ${t.title}`, [`${b.name}${b.organisation ? `, ${b.organisation}` : ''} booked ${b.people} place${b.people === 1 ? '' : 's'}.`, b.email, b.phone, b.notes && `\n${b.notes}`], b.email)
    return { ok: true, message: `Thank you, ${first(b.name)}. We’ve booked ${b.people === 1 ? 'your place' : `${b.people} places`} for ${t.title} on ${when}. Our team will email you the details.` }
  } catch (e) {
    console.error('[booking]', e)
    return { ok: false, error: OOPS }
  }
}
