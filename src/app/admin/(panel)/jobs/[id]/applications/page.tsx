import Link from 'next/link'
import { notFound } from 'next/navigation'
import { fmtDate } from '@/lib/format'
import { getJob, listApplications } from '@/lib/jobs'
import { applicationStatusAction } from '../../../../actions'
import { Card, Empty, PageHead, Pill } from '../../../ui'

export const metadata = { title: 'Applications' }

const LABEL = { new: 'New', shortlisted: 'Shortlisted', 'not-suitable': 'Not suitable' } as const
const TONE = { new: 'new', shortlisted: 'good', 'not-suitable': 'bad' } as const

export default async function Applications({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ show?: string }> }) {
  const j = await getJob(Number((await params).id))
  if (!j) notFound()
  const show = (await searchParams).show
  const all = await listApplications(j.id)
  const list = show && show in LABEL ? all.filter((a) => a.status === show) : all
  const n = (s: string) => all.filter((a) => a.status === s).length

  return (
    <>
      <PageHead
        title={j.title}
        back={{ href: '/admin/jobs', label: 'Jobs' }}
        sub={`${all.length} application${all.length === 1 ? '' : 's'} · ${n('shortlisted')} shortlisted`}
        action={<Link className="btn btn--ghost" href={`/admin/jobs/${j.id}`}>Edit job</Link>}
      />
      {all.length > 0 && (
        <nav className="tabs">
          <Link href={`/admin/jobs/${j.id}/applications`} className={!show ? 'is-on' : ''}>All ({all.length})</Link>
          {(['new', 'shortlisted', 'not-suitable'] as const).map((s) => (
            <Link key={s} href={`?show=${s}`} className={show === s ? 'is-on' : ''}>{LABEL[s]} ({n(s)})</Link>
          ))}
        </nav>
      )}
      {list.length === 0 ? (
        <Empty title={all.length ? 'Nobody here' : 'No applications yet'} text={all.length ? 'Choose another tab.' : 'When someone applies on the website, they’ll appear here with their CV and you’ll get an email.'} />
      ) : (
        <Card className="list">
          {list.map((a) => (
            <div key={a.id} className={`person-row${a.status === 'not-suitable' ? ' is-faded' : ''}`}>
              <div className="person-row__main">
                <b>{a.name}</b> <Pill tone={TONE[a.status]}>{LABEL[a.status]}</Pill>
                <p className="muted">
                  <a href={`mailto:${a.email}`}>{a.email}</a>
                  {a.phone && <> · <a href={`tel:${a.phone.replace(/\s/g, '')}`}>{a.phone}</a></>}
                  {a.linkedin && <> · <a href={a.linkedin.startsWith('http') ? a.linkedin : `https://${a.linkedin}`} target="_blank" rel="noreferrer">LinkedIn</a></>}
                  {' · '}applied {fmtDate(a.created_at, { day: 'numeric', month: 'short' })}
                </p>
                {a.note && <p className="note">{a.note}</p>}
              </div>
              <div className="actions">
                <a href={`/api/admin/cv/${a.id}`} target="_blank" className="btn btn--small btn--primary">Open CV</a>
                <form action={applicationStatusAction} className="actions">
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="job" value={j.id} />
                  {a.status !== 'shortlisted' && <button name="status" value="shortlisted" className="btn btn--small btn--good">Shortlist</button>}
                  {a.status !== 'not-suitable' && <button name="status" value="not-suitable" className="btn btn--small btn--quiet">Not suitable</button>}
                  {a.status !== 'new' && <button name="status" value="new" className="btn btn--small btn--quiet">Undo</button>}
                </form>
              </div>
            </div>
          ))}
        </Card>
      )}
    </>
  )
}
