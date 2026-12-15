import Link from 'next/link'
import { fmtDate, fmtTime } from '@/lib/format'
import { isUpcoming, listTrainings, spacesLeft } from '@/lib/trainings'
import { Card, Empty, Flash, PageHead, Pill, Status } from '../ui'

export const metadata = { title: 'Trainings' }

export default async function Trainings({ searchParams }: { searchParams: Promise<{ saved?: string; live?: string; deleted?: string }> }) {
  const sp = await searchParams
  const all = await listTrainings()
  const upcoming = all.filter(isUpcoming).reverse()
  const past = all.filter((t) => !isUpcoming(t))

  const Row = ({ t }: { t: (typeof all)[number] }) => {
    const left = spacesLeft(t)
    return (
      <div className="row">
        <span className="row__date">
          <b>{fmtDate(t.starts_at, { day: 'numeric' })}</b>
          {fmtDate(t.starts_at, { month: 'short' })}
        </span>
        <Link href={`/admin/trainings/${t.id}`} className="row__main">
          <b>{t.title}</b>
          <span className="muted">{t.kind} · {fmtDate(t.starts_at, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}, {fmtTime(t.starts_at)}{left !== null ? ` · ${left} place${left === 1 ? '' : 's'} left` : ''}</span>
        </Link>
        <Status live={t.published} />
        <Link href={`/admin/trainings/${t.id}/bookings`} className="btn btn--small btn--ghost">
          Bookings {t.booked ? `(${t.booked})` : ''} {t.new_bookings ? <Pill tone="new">{t.new_bookings} new</Pill> : null}
        </Link>
        <Link href={`/admin/trainings/${t.id}`} className="row__go">Edit</Link>
      </div>
    )
  }

  return (
    <>
      <PageHead title="Trainings" sub="Trainings, tax breakfasts and forums people can book on the website." action={<Link href="/admin/trainings/new" className="btn btn--primary">+ Add a training</Link>} />
      {sp.saved && <Flash>{sp.live === '1' ? <>“{sp.saved}” is on the website and open for booking.</> : <>“{sp.saved}” is saved as a draft. It’s not on the website yet.</>}</Flash>}
      {sp.deleted && <Flash>Training deleted.</Flash>}

      <h2 className="section-title">Coming up</h2>
      {upcoming.length ? (
        <Card className="list">{upcoming.map((t) => <Row key={t.id} t={t} />)}</Card>
      ) : (
        <Empty title="No upcoming trainings" text="Add your next training and people can book a place on the website." action={<Link href="/admin/trainings/new" className="btn btn--primary">+ Add a training</Link>} />
      )}

      {past.length > 0 && (
        <>
          <h2 className="section-title">Past</h2>
          <Card className="list list--quiet">{past.map((t) => <Row key={t.id} t={t} />)}</Card>
        </>
      )}
    </>
  )
}
