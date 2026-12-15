'use server'
import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

export type FormState = { ok: boolean; error?: string; message?: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const str = (fd: FormData, k: string, max = 2000) => String(fd.get(k) ?? '').trim().slice(0, max)

// Basic flood protection: at most 8 submissions per address per 10 minutes.
const hits = new Map<string, number[]>()
async function tooMany() {
  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'local'
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 8
}

/** Bots fill in the hidden "website" field; people never see it. */
const isBot = (fd: FormData) => Boolean(str(fd, 'website'))

async function guard(fd: FormData): Promise<FormState | null> {
  if (isBot(fd)) return { ok: true }
  if (await tooMany()) return { ok: false, error: 'You have sent several messages in a short time. Please try again in a few minutes.' }
  return null
}

export async function sendEnquiry(_: FormState, fd: FormData): Promise<FormState> {
  const stop = await guard(fd)
  if (stop) return stop
  const data = {
    name: str(fd, 'name', 120),
    email: str(fd, 'email', 200),
    phone: str(fd, 'phone', 40),
    organisation: str(fd, 'organisation', 160),
    service: str(fd, 'service', 120),
    message: str(fd, 'message', 5000),
  }
  if (!data.name || !EMAIL.test(data.email) || data.message.length < 5) {
    return { ok: false, error: 'Please add your name, a valid email address and a short message.' }
  }
  try {
    const payload = await getPayload({ config })
    await payload.create({ collection: 'enquiries', data: { ...data, status: 'new' } })
    return { ok: true, message: `Thank you, ${data.name.split(' ')[0]}. A member of our team will get back to you within one working day.` }
  } catch {
    return { ok: false, error: 'Something went wrong on our side. Please email info@ndakalaadvisory.co.ke instead.' }
  }
}

export async function subscribe(_: FormState, fd: FormData): Promise<FormState> {
  const stop = await guard(fd)
  if (stop) return stop
  const email = str(fd, 'email', 200).toLowerCase()
  if (!EMAIL.test(email)) return { ok: false, error: 'Please enter a valid email address.' }
  try {
    const payload = await getPayload({ config })
    const found = await payload.find({ collection: 'subscribers', where: { email: { equals: email } }, limit: 1 })
    if (!found.docs.length) await payload.create({ collection: 'subscribers', data: { email } })
    return { ok: true, message: 'You’re subscribed. Watch your inbox for our next insight.' }
  } catch {
    return { ok: false, error: 'We couldn’t subscribe you just now. Please try again.' }
  }
}

const CV_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']

export async function applyForJob(_: FormState, fd: FormData): Promise<FormState> {
  const stop = await guard(fd)
  if (stop) return stop
  const vacancy = Number(fd.get('vacancy'))
  const data = {
    name: str(fd, 'name', 120),
    email: str(fd, 'email', 200),
    phone: str(fd, 'phone', 40),
    linkedin: str(fd, 'linkedin', 300),
    coverNote: str(fd, 'coverNote', 5000),
  }
  const cv = fd.get('cv')
  if (!vacancy || !data.name || !EMAIL.test(data.email)) return { ok: false, error: 'Please add your name and a valid email address.' }
  if (!(cv instanceof File) || cv.size === 0) return { ok: false, error: 'Please attach your CV.' }
  if (!CV_TYPES.includes(cv.type)) return { ok: false, error: 'Your CV must be a PDF or Word document.' }
  if (cv.size > 8 * 1024 * 1024) return { ok: false, error: 'Your CV must be smaller than 8 MB.' }

  try {
    const payload = await getPayload({ config })
    const job = await payload.findByID({ collection: 'vacancies', id: vacancy }).catch(() => null)
    if (!job || job._status !== 'published' || new Date(job.closingDate) < new Date(new Date().setHours(0, 0, 0, 0))) {
      return { ok: false, error: 'Sorry, this position is no longer accepting applications.' }
    }
    const safeName = `${data.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-cv-${Date.now()}${cv.name.match(/\.[a-z0-9]+$/i)?.[0] ?? ''}`
    const file = await payload.create({
      collection: 'application-files',
      data: {},
      file: { data: Buffer.from(await cv.arrayBuffer()), mimetype: cv.type, name: safeName, size: cv.size },
    })
    await payload.create({ collection: 'applications', data: { ...data, vacancy, cv: file.id, status: 'new' } })
    return { ok: true, message: `Thank you, ${data.name.split(' ')[0]}. We’ve received your application for ${job.title} and will be in touch.` }
  } catch {
    return { ok: false, error: 'Something went wrong while uploading. Please try again.' }
  }
}

export async function registerForTraining(_: FormState, fd: FormData): Promise<FormState> {
  const stop = await guard(fd)
  if (stop) return stop
  const training = Number(fd.get('training'))
  const data = {
    name: str(fd, 'name', 120),
    email: str(fd, 'email', 200),
    phone: str(fd, 'phone', 40),
    organisation: str(fd, 'organisation', 160),
    attendees: Math.min(50, Math.max(1, Number(fd.get('attendees')) || 1)),
    message: str(fd, 'message', 2000),
  }
  if (!training || !data.name || !EMAIL.test(data.email)) return { ok: false, error: 'Please add your name and a valid email address.' }
  try {
    const payload = await getPayload({ config })
    const t = await payload.findByID({ collection: 'trainings', id: training }).catch(() => null)
    if (!t || t._status !== 'published' || !t.registrationOpen) return { ok: false, error: 'Registration for this training is closed.' }
    await payload.create({ collection: 'registrations', data: { ...data, training, status: 'new' } })
    return { ok: true, message: `You’re registered for ${t.title}. We’ll email the joining details to ${data.email}.` }
  } catch {
    return { ok: false, error: 'Something went wrong. Please try again or call us.' }
  }
}
