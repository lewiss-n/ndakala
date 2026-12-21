import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CTA, InsightCard, PageHero, PersonCard } from '@/components/site/Blocks'
import { Icon, serviceIcon } from '@/components/site/Icons'
import { Reveal } from '@/components/site/Reveal'
import { ScrollSpy } from '@/components/site/ScrollSpy'
import { LogoGrid } from '@/components/site/Sections'
import { logos, personBySlug, sectors, services } from '@/content/firm'
import { practiceFor, SECTOR_LABELS, SECTOR_ORDER, type SectorKey } from '@/content/practice'
import { listArticles } from '@/lib/articles'

const RELATED: Record<string, string[]> = {
  'audit-and-assurance': ['audit', 'governance'],
  'tax-advisory-and-compliance': ['tax'],
  'it-and-advisory-services': ['technology', 'advisory', 'governance'],
  'consulting-services': ['advisory', 'governance', 'news'],
}

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = services.find((x) => x.slug === slug)
  return s ? { title: s.title, description: s.summary } : {}
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const s = services.find((x) => x.slug === slug)
  if (!s) notFound()
  const area = practiceFor(s.slug)
  const insights = await listArticles({ live: true, limit: 60 })
  const others = services.filter((o) => o.slug !== s.slug)
  const related = insights.filter((i) => (RELATED[s.slug] || []).includes(i.category)).slice(0, 3)

  // Specialists named across the sub-services, partners first
  const leadSlugs = [...new Set([...s.leads.map((p) => p.slug), ...(area?.subs.map((x) => x.lead).filter(Boolean) as string[])])]
  const team = leadSlugs.map(personBySlug).filter((p): p is NonNullable<typeof p> => Boolean(p))
  const sectorKeys = [...new Set(area?.subs.flatMap((x) => x.sectors) ?? [])] as SectorKey[]
  const clients = logos.filter((l) => l.kind === 'client' && l.sector && sectorKeys.includes(l.sector))

  const spy = [
    { id: 'overview', label: 'Overview' },
    { id: 'services', label: `Our ${s.title.toLowerCase()} services` },
    { id: 'team', label: 'Your team' },
    { id: 'clients', label: 'Who we serve' },
  ]

  return (
    <>
      <PageHero crumbs={[{ href: '/#services', label: 'Services' }]} title={s.title} lead={area?.headline ?? s.summary} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split split--spy">
          <div>
            <div id="overview" className="anchor">
              <Reveal>
                <span className="eyebrow">Overview</span>
                <div className="prose prose--lead" style={{ marginTop: 20 }}>
                  {(area?.context ?? [s.summary]).map((t) => <p key={t}>{t}</p>)}
                </div>
              </Reveal>
              {area && (
                <div className="pillars">
                  {area.pillars.map((p, i) => (
                    <Reveal key={p.title} delay={i * 0.06} className="pillar">
                      <b>0{i + 1}</b>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>

            <div id="services" className="anchor" style={{ marginTop: 'clamp(56px,7vw,96px)' }}>
              <Reveal>
                <span className="eyebrow">What we do</span>
                <h2 className="h2" style={{ marginTop: 16 }}>Our {s.title.toLowerCase()} services</h2>
                <p className="lead" style={{ marginTop: 14 }}>Choose a service to see exactly what we do, how we work, what you receive, the standards we follow and who we do it for.</p>
              </Reveal>
              <div className="subgrid">
                {(area?.subs ?? []).map((sub, i) => (
                  <Reveal key={sub.slug} delay={(i % 2) * 0.06}>
                    <Link href={`/services/${s.slug}/${sub.slug}`} className="subcard">
                      <span className="subcard__n">{String(i + 1).padStart(2, '0')}</span>
                      <h3>{sub.title}</h3>
                      <p>{sub.short}</p>
                      <span className="subcard__meta">
                        {sub.scope.length} areas of work · {sub.deliverables.length} deliverables
                      </span>
                      <span className="subcard__go" aria-hidden>→</span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>

            <div id="team" className="anchor" style={{ marginTop: 'clamp(56px,7vw,96px)' }}>
              <Reveal>
                <span className="eyebrow">Your team</span>
                <h2 className="h2" style={{ marginTop: 16 }}>The people who lead this work</h2>
              </Reveal>
              <div className="people people--team" style={{ marginTop: 32 }}>
                {team.map((p, i) => <PersonCard p={p} key={p.slug} i={i} />)}
              </div>
            </div>

            <div id="clients" className="anchor" style={{ marginTop: 'clamp(56px,7vw,96px)' }}>
              <Reveal>
                <span className="eyebrow">Who we serve</span>
                <h2 className="h2" style={{ marginTop: 16 }}>Sectors and clients</h2>
              </Reveal>
              <div className="sector-chips">
                {sectorKeys.map((k) => {
                  const sec = sectors.find((x) => x.order === SECTOR_ORDER[k])
                  return (
                    <Reveal key={k} className="sector-chip">
                      <h3>{SECTOR_LABELS[k]}</h3>
                      {sec && <p>{sec.clients.join(' · ')}</p>}
                    </Reveal>
                  )
                })}
              </div>
              {clients.length > 0 && (
                <>
                  <p className="muted small-print">Selected organisations from our client references in these sectors.</p>
                  <LogoGrid logos={clients.slice(0, 24)} />
                </>
              )}
            </div>
          </div>

          <aside className="aside">
            <ScrollSpy items={spy} />
            <div className="facts" style={{ marginTop: 24 }}>
              <span className="eyebrow">Talk to us</span>
              <p style={{ margin: '14px 0 18px', color: 'var(--navy)' }}>Tell us what you need and the right partner will come back to you.</p>
              <Link href={`/?service=${encodeURIComponent(s.title)}#contact`} className="btn">
                Get in touch <span className="arrow">→</span>
              </Link>
            </div>
            <div style={{ marginTop: 28 }}>
              <span className="eyebrow">Other services</span>
              <ul className="offerings offerings--links" style={{ marginTop: 12 }}>
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/services/${o.slug}`} className="link">
                      <Icon name={serviceIcon(o.title)} /> {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--tint">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Insights</span>
                <h2 className="h2">Further <em>reading.</em></h2>
              </Reveal>
              <Reveal delay={0.1}>
                <Link href="/insights" className="link">All insights →</Link>
              </Reveal>
            </div>
            <div className="cards">{related.map((p, i) => <InsightCard post={p} key={p.id} i={i} />)}</div>
          </div>
        </section>
      )}
      <div style={{ height: 'clamp(48px,7vw,96px)' }} />
      <CTA title={`Let’s talk about ${s.title.toLowerCase()}.`} href={`/?service=${encodeURIComponent(s.title)}#contact`} />
    </>
  )
}
