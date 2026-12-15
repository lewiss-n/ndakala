import Link from 'next/link'
import { fmtDate, fmtTime } from '@/lib/format'
import { listMessages, listSubscribers } from '@/lib/inbox'
import { deleteMessageAction, deleteSubscriberAction, messageStatusAction } from '../../actions'
import { ConfirmButton } from '../ConfirmButton'
import { Card, Empty, PageHead, Pill } from '../ui'

export const metadata = { title: 'Messages' }

export default async function Messages({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const tab = (await searchParams).tab === 'subscribers' ? 'subscribers' : 'messages'
  const [messages, subs] = await Promise.all([listMessages(), listSubscribers()])
  const fresh = messages.filter((m) => m.status === 'new').length

  return (
    <>
      <PageHead title="Messages" sub="Messages from the contact form, and people who signed up for email updates." />
      <nav className="tabs">
        <Link href="/admin/messages" className={tab === 'messages' ? 'is-on' : ''}>Contact form ({messages.length}){fresh ? <Pill tone="new">{fresh} new</Pill> : null}</Link>
        <Link href="/admin/messages?tab=subscribers" className={tab === 'subscribers' ? 'is-on' : ''}>Email sign-ups ({subs.length})</Link>
      </nav>

      {tab === 'messages' ? (
        messages.length === 0 ? (
          <Empty title="No messages yet" text="Messages sent through the contact form will appear here, and you’ll get an email for each one." />
        ) : (
          <Card className="list">
            {messages.map((m) => (
              <div key={m.id} className={`person-row${m.status === 'done' ? ' is-faded' : ''}`}>
                <div className="person-row__main">
                  <b>{m.name}</b> {m.status === 'new' ? <Pill tone="new">New</Pill> : <Pill tone="good">Replied</Pill>} {m.service && <Pill>{m.service}</Pill>}
                  <p className="muted">
                    {m.organisation && <>{m.organisation} · </>}
                    <a href={`mailto:${m.email}`}>{m.email}</a>
                    {m.phone && <> · <a href={`tel:${m.phone.replace(/\s/g, '')}`}>{m.phone}</a></>}
                    {' · '}{fmtDate(m.created_at, { day: 'numeric', month: 'short' })}, {fmtTime(m.created_at)}
                  </p>
                  <p className="note">{m.message}</p>
                </div>
                <div className="actions">
                  <a className="btn btn--small btn--primary" href={`mailto:${m.email}?subject=${encodeURIComponent('Re: your message to Ndakala Advisory')}`}>Reply by email</a>
                  <form action={messageStatusAction}>
                    <input type="hidden" name="id" value={m.id} />
                    {m.status === 'new' ? (
                      <button name="status" value="done" className="btn btn--small btn--good">Mark as replied</button>
                    ) : (
                      <button name="status" value="new" className="btn btn--small btn--quiet">Mark as new</button>
                    )}
                  </form>
                  <form action={deleteMessageAction}>
                    <input type="hidden" name="id" value={m.id} />
                    <ConfirmButton className="btn btn--small btn--quiet" message="Delete this message?">Delete</ConfirmButton>
                  </form>
                </div>
              </div>
            ))}
          </Card>
        )
      ) : subs.length === 0 ? (
        <Empty title="No sign-ups yet" text="People who enter their email at the bottom of the website appear here." />
      ) : (
        <>
          <p style={{ margin: '0 0 16px' }}>
            <a className="btn btn--ghost" href="/api/admin/export/subscribers">Download the list (Excel)</a>
          </p>
          <Card className="list">
            {subs.map((s) => (
              <div key={s.id} className="row">
                <span className="row__main">
                  <b>{s.email}</b>
                  <span className="muted">Signed up {fmtDate(s.created_at, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </span>
                <form action={deleteSubscriberAction}>
                  <input type="hidden" name="id" value={s.id} />
                  <ConfirmButton className="btn btn--small btn--quiet" message={`Remove ${s.email} from the list?`}>Remove</ConfirmButton>
                </form>
              </div>
            ))}
          </Card>
        </>
      )}
    </>
  )
}
