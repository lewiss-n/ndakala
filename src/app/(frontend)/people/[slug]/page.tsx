import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CTA, PersonCard } from '@/components/site/Blocks'
import { PeopleHero, PeopleSection, teamFromSlug } from '@/components/site/People'
import { Counter } from '@/components/site/Counter'
import { Img } from '@/components/site/Img'
import { Reveal } from '@/components/site/Reveal'
import { people, personBySlug } from '@/content/firm'
import { practiceAreas } from '@/content/practice'
import { fullName } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

const GROUP_LABEL = { board: 'Advisory Board', partners: 'Partners', technical: 'Senior Management' } as const
const GROUP_SLUG = { board: 'advisory-board', partners: 'partners', technical: 'senior-management' } as const

export const generateStaticParams = () => [...people.filter((p) => p.bio).map((p) => ({ slug: p.slug })), { slug: 'advisory-board' }, { slug: 'partners' }, { slug: 'senior-management' }]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug
  const team = teamFromSlug(slug)
  if (team) return { title: `${team.label} | Our people` }
  const p = personBySlug(slug)
  return p ? { title: `${fullName(p)}, ${p.role}`, description: p.why ?? p.bio?.[0] } : {}
}

export default async function PersonPage({ params }: Props) {
  const slug = (await params).slug
  // /people/advisory-board, /people/partners and /people/senior-management are the team tabs
  const team = teamFromSlug(slug)
  if (team) {
    return (
      <>
        <PeopleHero />
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <PeopleSection initial={team.key} />
          </div>
        </section>
        <CTA />
      </>
    )
  }
  const p = personBySlug(slug)
  if (!p || !p.bio) notFound()

  // Services this person leads
  const leads = practiceAreas.flatMap((a) => a.subs.filter((s) => s.lead === p.slug).map((s) => ({ ...s, service: a.service })))
  const colleagues = people.filter((x) => x.group === p.group && x.slug !== p.slug && x.bio).slice(0, 4)

  return (
    <>
      <section className="section profile">
        <div className="wrap profile__grid">
          <Reveal className="profile__photo">
            <div className="person__photo">
              <Img src={p.photo} alt={p.name} priority sizes="(min-width: 900px) 34vw, 100vw" width={900} height={1125} />
            </div>
          </Reveal>
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/people">Our people</Link>
              <span aria-hidden>/ </span>
              <Link href={`/people/${GROUP_SLUG[p.group]}`}>{GROUP_LABEL[p.group]}</Link>
            </nav>
            <h1 className="profile__name">{fullName(p)}</h1>
            <p className="lead" style={{ margin: 0 }}>{p.role}{p.office ? ` · ${p.office}` : ''}</p>
            {p.specialism && <p className="profile__spec">{p.specialism}</p>}
            {p.credentials && <p className="tag" style={{ marginTop: 14 }}>{p.credentials}</p>}
            {p.why && (
              <Reveal className="why" >
                <span className="why__label">Why it matters to you</span>
                <p>{p.why}</p>
              </Reveal>
            )}
          </div>
        </div>

        {p.metrics && p.metrics.length > 0 && (
          <div className="wrap">
            <div className="metrics" aria-label="At a glance">
              {p.metrics.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.07} className="metric">
                  <b><Counter value={m.value} /></b>
                  <span>{m.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap profile__body">
          <div>
            <Reveal>
              <span className="eyebrow">Profile</span>
              <div className="prose" style={{ marginTop: 18 }}>
                {p.bio.map((t) => <p key={t}>{t}</p>)}
              </div>
            </Reveal>
            {p.highlights && p.highlights.length > 0 && (
              <div style={{ marginTop: 48 }}>
                <Reveal><h2 className="deep__h">What {p.name.split(' ')[0]} has done</h2></Reveal>
                <ul className="ticks">
                  {p.highlights.map((h, i) => <Reveal as="li" key={h} delay={(i % 4) * 0.04}>{h}</Reveal>)}
                </ul>
              </div>
            )}
            {leads.length > 0 && (
              <div style={{ marginTop: 48 }}>
                <Reveal><h2 className="deep__h">Services {p.name.split(' ')[0]} leads</h2></Reveal>
                <div className="subgrid subgrid--small">
                  {leads.map((s, i) => (
                    <Reveal key={s.slug} delay={(i % 2) * 0.05}>
                      <Link href={`/services/${s.service}/${s.slug}`} className="subcard">
                        <h3>{s.title}</h3>
                        <p>{s.short}</p>
                        <span className="subcard__go" aria-hidden>→</span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="profile__facts">
            {[
              ['What they do', p.focus],
              ['Sectors', p.sectors],
              ['Education', p.education],
              ['Professional bodies', p.memberships],
              ['Languages', p.languages],
            ]
              .filter(([, v]) => v && (v as readonly string[]).length)
              .map(([label, v], i) => (
                <Reveal key={label as string} delay={i * 0.05} className="fact-box">
                  <h3>{label as string}</h3>
                  <ul>{(v as readonly string[]).map((x) => <li key={x}>{x}</li>)}</ul>
                </Reveal>
              ))}
            <Link href="/#contact" className="btn" style={{ marginTop: 8 }}>
              Talk to {p.name.split(' ')[0]} <span className="arrow">→</span>
            </Link>
          </aside>
        </div>
      </section>

      {colleagues.length > 0 && (
        <section className="section section--tint">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">{GROUP_LABEL[p.group]}</span>
                <h2 className="h2">Work alongside</h2>
              </Reveal>
              <Reveal delay={0.1}><Link href="/people" className="link">All our people →</Link></Reveal>
            </div>
            <div className="people">{colleagues.map((c, i) => <PersonCard p={c} key={c.slug} i={i} />)}</div>
          </div>
        </section>
      )}
      <div style={{ height: 'clamp(48px,7vw,96px)' }} />
      <CTA />
    </>
  )
}
