import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Person } from '@/payload-types'
import { CTA, InsightCard, PageHero, PersonCard } from '@/components/site/Blocks'
import { Reveal } from '@/components/site/Reveal'
import { RichText } from '@/components/site/RichText'
import { getInsights, getService, getServices } from '@/lib/cms'

const RELATED: [RegExp, string[]][] = [
  [/audit|assurance/i, ['audit', 'governance']],
  [/tax/i, ['tax']],
  [/it|technology|advisory/i, ['technology', 'advisory', 'governance']],
  [/consult/i, ['advisory', 'governance', 'news']],
]

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getService((await params).slug)
  if (!s) return {}
  return { title: s.meta?.title || s.title, description: s.meta?.description || s.summary }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const [s, all, insights] = await Promise.all([getService(slug), getServices(), getInsights(60)])
  if (!s) notFound()
  const leads = (s.leads || []).filter((p): p is Person => typeof p === 'object')
  const others = all.filter((o) => o.id !== s.id)
  const cats = RELATED.find(([re]) => re.test(s.title))?.[1] || []
  const related = insights.filter((i) => cats.includes(i.category)).slice(0, 3)

  return (
    <>
      <PageHero crumbs={[{ href: '/#services', label: 'Services' }]} title={s.title} lead={s.summary} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            {s.offerings && s.offerings.length > 0 && (
              <Reveal>
                <span className="eyebrow">What we offer</span>
                <ul className="offerings" style={{ marginTop: 24 }}>
                  {s.offerings.map((o) => (
                    <li key={o.id}>
                      <div>
                        <b>{o.name}</b>
                        {o.description && <span>{o.description}</span>}
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            {s.content && (
              <Reveal>
                <div style={{ marginTop: 48 }}>
                  <RichText data={s.content} />
                </div>
              </Reveal>
            )}
          </div>
          <aside className="aside">
            {leads.length > 0 && (
              <div className="facts">
                <span className="eyebrow">Talk to</span>
                <div className="people people--lg people--pair" style={{ marginTop: 20 }}>
                  {leads.map((p) => <PersonCard p={p} key={p.id} />)}
                </div>
                <Link href={`/?service=${encodeURIComponent(s.title)}#contact`} className="btn" style={{ marginTop: 24 }}>
                  Get in touch <span className="arrow">→</span>
                </Link>
              </div>
            )}
            {others.length > 0 && (
              <div style={{ marginTop: 32 }}>
                <span className="eyebrow">Other services</span>
                <ul className="offerings offerings--links" style={{ marginTop: 16 }}>
                  {others.map((o) => (
                    <li key={o.id}>
                      <Link href={`/services/${o.slug}`} className="link">{o.title} →</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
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
