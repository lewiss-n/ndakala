import type { Payload, TypedUser } from 'payload'
import Link from 'next/link'

type Props = { payload: Payload; user?: TypedUser | null }

const actions = [
  { href: '/admin/collections/insights/create', title: 'Write an article', text: 'Share a tax alert, insight or firm news.' },
  { href: '/admin/collections/vacancies/create', title: 'Post a vacancy', text: 'Advertise an open position on the careers page.' },
  { href: '/admin/collections/trainings/create', title: 'Add a training', text: 'Announce a workshop, forum or course.' },
  { href: '/admin/collections/people/create', title: 'Add a team member', text: 'Show a new colleague on the People page.' },
]

async function countNew(payload: Payload, collection: 'enquiries' | 'applications' | 'registrations') {
  try {
    const r = await payload.count({ collection, where: { status: { equals: 'new' } }, overrideAccess: true })
    return r.totalDocs
  } catch {
    return 0
  }
}

export async function Dashboard({ payload, user }: Props) {
  const [enquiries, applications, registrations] = await Promise.all([
    countNew(payload, 'enquiries'),
    countNew(payload, 'applications'),
    countNew(payload, 'registrations'),
  ])
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const first = (user as { name?: string } | null)?.name?.split(' ')[0]

  const inbox = [
    { href: '/admin/collections/enquiries?where[status][equals]=new', label: 'New enquiries', n: enquiries },
    { href: '/admin/collections/applications?where[status][equals]=new', label: 'New job applications', n: applications },
    { href: '/admin/collections/registrations?where[status][equals]=new', label: 'New training registrations', n: registrations },
  ]

  return (
    <div className="nd-dash">
      <div className="nd-dash__hello">
        <p className="nd-dash__eyebrow">Ndakala Advisory · Website admin</p>
        <h1>{greeting}{first ? `, ${first}` : ''}.</h1>
        <p>What would you like to do today? Everything you publish appears on the website straight away.</p>
        <a className="nd-dash__view" href="/" target="_blank" rel="noreferrer">View the website ↗</a>
      </div>

      <div className="nd-dash__grid">
        {actions.map((a) => (
          <Link key={a.href} href={a.href} className="nd-dash__card">
            <span className="nd-dash__plus">+</span>
            <strong>{a.title}</strong>
            <span>{a.text}</span>
          </Link>
        ))}
      </div>

      <div className="nd-dash__inbox">
        {inbox.map((i) => (
          <Link key={i.href} href={i.href} className={`nd-dash__count${i.n ? ' is-active' : ''}`}>
            <b>{i.n}</b>
            <span>{i.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
