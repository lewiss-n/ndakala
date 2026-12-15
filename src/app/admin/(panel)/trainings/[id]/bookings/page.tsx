import Link from 'next/link'
import { notFound } from 'next/navigation'
import { fmtDate, fmtTime } from '@/lib/format'
import { getTraining, listBookings } from '@/lib/trainings'
import { bookingStatusAction } from '../../../../actions'
import { Card, Empty, PageHead, Pill } from '../../../ui'

export const metadata = { title: 'Bookings' }

const LABEL = { new: 'New', confirmed: 'Confirmed', cancelled: 'Cancelled' } as const
const TONE = { new: 'new', confirmed: 'good', cancelled: 'bad' } as const

export default async function Bookings({ params }: { params: Promise<{ id: string }> }) {
  const t = await getTraining(Number((await params).id))
  if (!t) notFound()
  const list = await listBookings(t.id)
  const going = list.filter((b) => b.status !== 'cancelled').reduce((n, b) => n + b.people, 0)

  return (
    <>
      <PageHead
        title={t.title}
        back={{ href: '/admin/trainings', label: 'Trainings' }}
        sub={`${fmtDate(t.starts_at, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, ${fmtTime(t.starts_at)} · ${going} ${going === 1 ? 'person' : 'people'} booked${t.seats ? ` of ${t.seats} places` : ''}`}
        action={
          <div className="actions">
            {list.length > 0 && <a className="btn btn--ghost" href={`/api/admin/export/bookings/${t.id}`}>Download list (Excel)</a>}
            <Link className="btn btn--ghost" href={`/admin/trainings/${t.id}`}>Edit training</Link>
          </div>
        }
      />
      {list.length === 0 ? (
        <Empty title="No bookings yet" text="When someone books a place on the website, they’ll appear here and you’ll get an email." />
      ) : (
        <Card className="list">
          {list.map((b) => (
            <div key={b.id} className={`person-row${b.status === 'cancelled' ? ' is-faded' : ''}`}>
              <div className="person-row__main">
                <b>{b.name}</b> {b.people > 1 && <Pill>{b.people} people</Pill>} <Pill tone={TONE[b.status]}>{LABEL[b.status]}</Pill>
                <p className="muted">
                  {b.organisation && <>{b.organisation} · </>}
                  <a href={`mailto:${b.email}`}>{b.email}</a>
                  {b.phone && <> · <a href={`tel:${b.phone.replace(/\s/g, '')}`}>{b.phone}</a></>}
                  {' · '}booked {fmtDate(b.created_at, { day: 'numeric', month: 'short' })}
                </p>
                {b.notes && <p className="note">“{b.notes}”</p>}
              </div>
              <form action={bookingStatusAction} className="actions">
                <input type="hidden" name="id" value={b.id} />
                <input type="hidden" name="training" value={t.id} />
                {b.status !== 'confirmed' && <button name="status" value="confirmed" className="btn btn--small btn--good">Mark confirmed</button>}
                {b.status !== 'cancelled' && <button name="status" value="cancelled" className="btn btn--small btn--quiet">Cancel</button>}
                {b.status === 'cancelled' && <button name="status" value="new" className="btn btn--small btn--quiet">Undo</button>}
              </form>
            </div>
          ))}
        </Card>
      )}
    </>
  )
}
