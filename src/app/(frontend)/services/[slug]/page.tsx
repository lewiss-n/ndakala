import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CTA, InsightCard, PageHero, PersonCard } from '@/components/site/Blocks'
import { Reveal } from '@/components/site/Reveal'
import { TextBlocks } from '@/components/site/TextBlocks'
import { services } from '@/content/firm'
import { listArticles } from '@/lib/articles'

const RELATED: [RegExp, string[]][] = [
  [/audit|assurance/i, ['audit', 'governance']],
  [/tax/i, ['tax']],
  [/it|technology|advisory/i, ['technology', 'advisory', 'governance']],
  [/consult/i, ['advisory', 'governance', 'news']],
]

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
  const insights = await listArticles({ live: true, limit: 60 })
  if (!s) notFound()
  const leads = s.leads
  const others = services.filter((o) => o.slug !== s.slug)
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
                  {s.offerings.map(([name, description]) => (
                    <li key={name}>
                      <div>
                        <b>{name}</b>
                        {description && <span>{description}</span>}
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            <Reveal>
              <div style={{ marginTop: 48 }}>
                <TextBlocks blocks={s.body} />
              </div>
            </Reveal>
          </div>
          <aside className="aside">
            {leads.length > 0 && (
              <div className="facts">
                <span className="eyebrow">Talk to</span>
                <div className="people people--lg people--pair" style={{ marginTop: 20 }}>
                  {leads.map((p) => <PersonCard p={p} key={p.slug} />)}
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
                    <li key={o.slug}>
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
