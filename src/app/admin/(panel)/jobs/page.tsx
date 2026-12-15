import Link from 'next/link'
import { fmtDate } from '@/lib/format'
import { isOpen, listJobs } from '@/lib/jobs'
import { Card, Empty, Flash, PageHead, Pill, Status } from '../ui'

export const metadata = { title: 'Jobs' }

export default async function Jobs({ searchParams }: { searchParams: Promise<{ saved?: string; live?: string; deleted?: string }> }) {
  const sp = await searchParams
  const all = await listJobs()
  const open = all.filter(isOpen)
  const closed = all.filter((j) => !isOpen(j))

  const Row = ({ j }: { j: (typeof all)[number] }) => (
    <div className="row">
      <Link href={`/admin/jobs/${j.id}`} className="row__main">
        <b>{j.title}</b>
        <span className="muted">{[j.department, j.location, j.job_type].filter(Boolean).join(' · ')} · {isOpen(j) ? 'closes' : 'closed'} {fmtDate(j.closes_on + 'T12:00:00+03:00', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
      </Link>
      <Status live={j.published && isOpen(j)} label={j.published && !isOpen(j) ? 'Closed' : undefined} />
      <Link href={`/admin/jobs/${j.id}/applications`} className="btn btn--small btn--ghost">
        Applications {j.applicants ? `(${j.applicants})` : ''} {j.new_applicants ? <Pill tone="new">{j.new_applicants} new</Pill> : null}
      </Link>
      <Link href={`/admin/jobs/${j.id}`} className="row__go">Edit</Link>
    </div>
  )

  return (
    <>
      <PageHead title="Jobs" sub="Vacancies on the Careers page. People apply with their CV." action={<Link href="/admin/jobs/new" className="btn btn--primary">+ Post a job</Link>} />
      {sp.saved && <Flash>{sp.live === '1' ? <>“{sp.saved}” is on the Careers page.</> : <>“{sp.saved}” is saved as a draft. It’s not on the website yet.</>}</Flash>}
      {sp.deleted && <Flash>Job deleted.</Flash>}

      <h2 className="section-title">Open</h2>
      {open.length ? (
        <Card className="list">{open.map((j) => <Row key={j.id} j={j} />)}</Card>
      ) : (
        <Empty title="No open jobs" text="Post a vacancy and it will appear on the Careers page until its closing date." action={<Link href="/admin/jobs/new" className="btn btn--primary">+ Post a job</Link>} />
      )}
      {closed.length > 0 && (
        <>
          <h2 className="section-title">Closed</h2>
          <Card className="list list--quiet">{closed.map((j) => <Row key={j.id} j={j} />)}</Card>
        </>
      )}
    </>
  )
}
