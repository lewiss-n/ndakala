import Link from 'next/link'
import { counts } from '@/lib/inbox'
import { recentApplications } from '@/lib/jobs'
import { recentBookings } from '@/lib/trainings'
import { fmtDate } from '@/lib/format'
import { Card } from './ui'

export const metadata = { title: 'Home' }

function greeting() {
  const h = Number(new Date().toLocaleString('en-GB', { timeZone: 'Africa/Nairobi', hour: 'numeric', hour12: false }))
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

export default async function Dashboard() {
  const [c, bookings, apps] = await Promise.all([counts(), recentBookings(5), recentApplications(5)])
  const waiting = [
    c.bookings && { href: '/admin/trainings', text: `${c.bookings} new training booking${c.bookings === 1 ? '' : 's'}` },
    c.applications && { href: '/admin/jobs', text: `${c.applications} new job application${c.applications === 1 ? '' : 's'}` },
    c.messages && { href: '/admin/messages', text: `${c.messages} new message${c.messages === 1 ? '' : 's'} from the contact form` },
  ].filter(Boolean) as { href: string; text: string }[]

  return (
    <>
      <header className="head">
        <div>
          <h1 className="title">{greeting()}.</h1>
          <p className="muted">What would you like to do?</p>
        </div>
      </header>

      <div className="tiles">
        <Link href="/admin/articles/new" className="tile">
          <span className="tile__icon">✎</span>
          <b>Write an article</b>
          <span>Post news, tax alerts or insights to the blog.</span>
        </Link>
        <Link href="/admin/trainings/new" className="tile">
          <span className="tile__icon">＋</span>
          <b>Add a training</b>
          <span>Put an upcoming training or forum online for people to book.</span>
        </Link>
        <Link href="/admin/jobs/new" className="tile">
          <span className="tile__icon">＋</span>
          <b>Post a job</b>
          <span>Advertise a vacancy and receive applications with CVs.</span>
        </Link>
      </div>

      {waiting.length > 0 ? (
        <div className="waiting">
          {waiting.map((w) => (
            <Link key={w.href} href={w.href} className="waiting__item">
              <span className="dot" /> {w.text} <span className="waiting__go">View →</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="alert alert--calm">You’re all caught up. Nothing new is waiting.</p>
      )}

      <div className="grid2" style={{ marginTop: 24 }}>
        <Card>
          <h2 className="title-sm">Latest bookings</h2>
          {bookings.length ? (
            <ul className="mini">
              {bookings.map((b) => (
                <li key={b.id}>
                  <Link href={`/admin/trainings/${b.training_id}/bookings`}>
                    <b>{b.name}</b> {b.people > 1 ? `(${b.people} people)` : ''}
                    <span className="muted">{b.training_title} · {fmtDate(b.created_at, { day: 'numeric', month: 'short' })}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No bookings yet.</p>
          )}
        </Card>
        <Card>
          <h2 className="title-sm">Latest applications</h2>
          {apps.length ? (
            <ul className="mini">
              {apps.map((a) => (
                <li key={a.id}>
                  <Link href={`/admin/jobs/${a.job_id}/applications`}>
                    <b>{a.name}</b>
                    <span className="muted">{a.job_title} · {fmtDate(a.created_at, { day: 'numeric', month: 'short' })}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No applications yet.</p>
          )}
        </Card>
      </div>

      <p className="muted small" style={{ marginTop: 28 }}>
        On the website now: {c.articles} article{c.articles === 1 ? '' : 's'}, {c.trainings} upcoming training{c.trainings === 1 ? '' : 's'}, {c.jobs} open job{c.jobs === 1 ? '' : 's'}.
      </p>
    </>
  )
}
