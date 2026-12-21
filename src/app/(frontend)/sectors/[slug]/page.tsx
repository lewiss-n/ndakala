import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CTA, InsightCard, PageHero, PersonCard } from '@/components/site/Blocks'
import { Reveal } from '@/components/site/Reveal'
import { ScrollSpy } from '@/components/site/ScrollSpy'
import { LogoGrid } from '@/components/site/Sections'
import { logos, personBySlug, sectors, services } from '@/content/firm'
import { subService } from '@/content/practice'
import { sectorPage, sectorPages } from '@/content/sectors'
import { listArticles } from '@/lib/articles'

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => sectorPages.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const sec = sectors.find((s) => s.slug === slug)
  const page = sectorPage(slug)
  return sec && page ? { title: sec.title, description: page.headline } : {}
}

export default async function SectorPage({ params }: Props) {
  const { slug } = await params
  const sec = sectors.find((s) => s.slug === slug)
  const page = sectorPage(slug)
  if (!sec || !page) notFound()
  const clients = logos.filter((l) => l.kind === 'client' && l.sector === page.key)
  const team = page.leads.map(personBySlug).filter((p): p is NonNullable<typeof p> => Boolean(p))
  const insights = (await listArticles({ live: true, limit: 60 })).filter((a) => page.insightCategories.includes(a.category)).slice(0, 3)
  const others = sectors.filter((s) => s.slug !== slug)

  const spy = [
    { id: 'overview', label: 'Overview' },
    { id: 'segments', label: 'Who we serve' },
    { id: 'issues', label: 'Key issues' },
    { id: 'regulators', label: 'Regulators' },
    { id: 'services', label: 'How we help' },
    { id: 'team', label: 'Your team' },
    ...(clients.length ? [{ id: 'clients', label: 'Clients' }] : []),
  ]

  return (
    <>
      <PageHero crumbs={[{ href: '/#sectors', label: 'Sectors' }]} title={sec.title} lead={page.headline} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split split--spy">
          <div className="deep">
            <section id="overview" className="anchor">
              <Reveal>
                <div className="prose prose--lead">{page.intro.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}</div>
              </Reveal>
            </section>

            <section id="segments" className="anchor">
              <Reveal><h2 className="deep__h">Who we serve</h2></Reveal>
              <ul className="ticks">{sec.clients.map((c, i) => <Reveal as="li" key={c} delay={(i % 4) * 0.04}>{c}</Reveal>)}</ul>
            </section>

            <section id="issues" className="anchor">
              <Reveal><h2 className="deep__h">The issues on our clients’ agenda</h2></Reveal>
              <div className="practice">
                {page.issues.map((x, i) => (
                  <Reveal key={x.title} delay={(i % 2) * 0.06} className="practice__item">
                    <span className="tag">0{i + 1}</span>
                    <h3>{x.title}</h3>
                    <p>{x.text}</p>
                  </Reveal>
                ))}
              </div>
            </section>

            <section id="regulators" className="anchor">
              <Reveal><h2 className="deep__h">Regulators and frameworks</h2></Reveal>
              <dl className="standards">
                {page.regulators.map((r, i) => (
                  <Reveal key={r.name} delay={(i % 3) * 0.05} className="standard">
                    <dt>{r.name}</dt>
                    <dd>{r.note}</dd>
                  </Reveal>
                ))}
              </dl>
            </section>

            <section id="services" className="anchor">
              <Reveal><h2 className="deep__h">How we help</h2></Reveal>
              <div className="subgrid" style={{ marginTop: 0 }}>
                {page.services.map(([line, sub], i) => {
                  const item = subService(line, sub)
                  const svc = services.find((s) => s.slug === line)
                  if (!item || !svc) return null
                  return (
                    <Reveal key={sub} delay={(i % 2) * 0.06}>
                      <Link href={`/services/${line}/${sub}`} className="subcard">
                        <span className="subcard__n">{svc.title}</span>
                        <h3>{item.title}</h3>
                        <p>{item.short}</p>
                        <span className="subcard__go" aria-hidden>→</span>
                      </Link>
                    </Reveal>
                  )
                })}
              </div>
            </section>

            <section id="team" className="anchor">
              <Reveal><h2 className="deep__h">Your team</h2></Reveal>
              <div className="people people--team">{team.map((p, i) => <PersonCard p={p} key={p.slug} i={i} />)}</div>
            </section>

            {clients.length > 0 && (
              <section id="clients" className="anchor">
                <Reveal><h2 className="deep__h">Clients in this sector</h2></Reveal>
                <p className="muted small-print" style={{ marginTop: 0 }}>Selected organisations from our client references.</p>
                <LogoGrid logos={clients} />
              </section>
            )}
          </div>

          <aside className="aside">
            <ScrollSpy items={spy} />
            <div className="facts" style={{ marginTop: 24 }}>
              <span className="eyebrow">Talk to us</span>
              <p style={{ margin: '14px 0 18px', color: 'var(--navy)' }}>Tell us about your organisation and a sector specialist will come back to you.</p>
              <Link href="/#contact" className="btn">Get in touch <span className="arrow">→</span></Link>
            </div>
            <div style={{ marginTop: 28 }}>
              <span className="eyebrow">Other sectors</span>
              <ul className="offerings offerings--links" style={{ marginTop: 12 }}>
                {others.map((o) => <li key={o.slug}><Link href={`/sectors/${o.slug}`} className="link">{o.title}</Link></li>)}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {insights.length > 0 && (
        <section className="section section--tint">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Insights</span>
                <h2 className="h2">Further <em>reading.</em></h2>
              </Reveal>
              <Reveal delay={0.1}><Link href="/insights" className="link">All insights →</Link></Reveal>
            </div>
            <div className="cards">{insights.map((p, i) => <InsightCard post={p} key={p.id} i={i} />)}</div>
          </div>
        </section>
      )}
      <div style={{ height: 'clamp(48px,7vw,96px)' }} />
      <CTA />
    </>
  )
}
