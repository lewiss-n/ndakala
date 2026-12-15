import 'server-only'
import { one, query } from './db'
import { uniqueSlug } from './articles'

export type Job = {
  id: number
  slug: string
  title: string
  department: string
  location: string
  job_type: string
  summary: string
  body: string
  closes_on: string
  published: boolean
  applicants?: number
  new_applicants?: number
}

export const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Attachment']
export const DEPARTMENTS = ['Audit & Assurance', 'Tax', 'Advisory', 'Consulting', 'Outsourcing', 'IT', 'Human Capital', 'Finance & Admin', 'Business Development']

const COLS = `j.id, j.slug, j.title, j.department, j.location, j.job_type, j.summary, j.body, j.closes_on::text, j.published,
  (SELECT count(*) FROM applications a WHERE a.job_id = j.id)::int AS applicants,
  (SELECT count(*) FROM applications a WHERE a.job_id = j.id AND a.status = 'new')::int AS new_applicants`

/** Open until the end of its closing day, Nairobi time. */
export const isOpen = (j: Pick<Job, 'closes_on'>) => new Date(`${j.closes_on}T23:59:59+03:00`).getTime() >= Date.now()

export const listJobs = (opts: { live?: boolean } = {}) =>
  query<Job>(`SELECT ${COLS} FROM jobs j WHERE ($1::boolean IS NULL OR j.published = $1) ORDER BY j.closes_on DESC, j.id DESC`, [opts.live ?? null])

export const getJob = (id: number) => one<Job>(`SELECT ${COLS} FROM jobs j WHERE j.id = $1`, [id])
export const getLiveJob = (slug: string) => one<Job>(`SELECT ${COLS} FROM jobs j WHERE j.slug = $1 AND j.published`, [slug])

export type JobInput = Omit<Job, 'id' | 'slug' | 'applicants' | 'new_applicants'>

export async function saveJob(input: JobInput, id?: number) {
  const slug = await uniqueSlug('jobs', input.title, id)
  const v = [slug, input.title, input.department, input.location, input.job_type, input.summary, input.body, input.closes_on, input.published]
  if (id) {
    const row = await one<{ id: number }>(
      `UPDATE jobs SET slug = CASE WHEN published THEN slug ELSE $1 END, title=$2, department=$3, location=$4, job_type=$5, summary=$6, body=$7, closes_on=$8, published=$9, updated_at=now()
       WHERE id=$10 RETURNING id`,
      [...v, id],
    )
    return row?.id
  }
  const row = await one<{ id: number }>(
    'INSERT INTO jobs (slug, title, department, location, job_type, summary, body, closes_on, published) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id',
    v,
  )
  return row?.id
}

export const deleteJob = (id: number) => query('DELETE FROM jobs WHERE id = $1', [id])

export type Application = { id: number; job_id: number; name: string; email: string; phone: string; linkedin: string; note: string; cv_file: string; cv_name: string; status: 'new' | 'shortlisted' | 'not-suitable'; created_at: string; job_title?: string }

const APP_COLS = 'a.id, a.job_id, a.name, a.email, a.phone, a.linkedin, a.note, a.cv_file, a.cv_name, a.status, a.created_at::text'

export const listApplications = (jobId: number) => query<Application>(`SELECT ${APP_COLS} FROM applications a WHERE a.job_id = $1 ORDER BY a.created_at DESC`, [jobId])
export const getApplication = (id: number) => one<Application>(`SELECT ${APP_COLS} FROM applications a WHERE a.id = $1`, [id])
export const recentApplications = (limit = 5) =>
  query<Application>(`SELECT ${APP_COLS}, j.title AS job_title FROM applications a JOIN jobs j ON j.id = a.job_id ORDER BY a.created_at DESC LIMIT $1`, [limit])

export const addApplication = (a: Omit<Application, 'id' | 'status' | 'created_at'>) =>
  one<{ id: number }>(
    'INSERT INTO applications (job_id, name, email, phone, linkedin, note, cv_file, cv_name) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id',
    [a.job_id, a.name, a.email, a.phone, a.linkedin, a.note, a.cv_file, a.cv_name],
  )

export const setApplicationStatus = (id: number, status: Application['status']) => query('UPDATE applications SET status = $2 WHERE id = $1', [id, status])
