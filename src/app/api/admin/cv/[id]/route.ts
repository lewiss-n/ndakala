import { isAdmin } from '@/lib/auth'
import { readCv } from '@/lib/files'
import { getApplication } from '@/lib/jobs'

const TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

/** CVs are only ever sent to a signed-in admin. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return new Response('Not signed in', { status: 401 })
  const app = await getApplication(Number((await ctx.params).id))
  const buf = app && (await readCv(app.cv_file))
  if (!app || !buf) return new Response('Not found', { status: 404 })
  const ext = app.cv_file.split('.').pop()!
  const name = `${app.name.replace(/[^\w ]+/g, '').trim() || 'Applicant'} - CV.${ext}`
  return new Response(new Uint8Array(buf), {
    headers: {
      'Content-Type': TYPES[ext],
      'Content-Disposition': `${ext === 'pdf' ? 'inline' : 'attachment'}; filename="${name}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
