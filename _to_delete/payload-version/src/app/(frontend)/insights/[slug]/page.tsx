import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Media, Person } from '@/payload-types'
import { CTA, InsightCard } from '@/components/site/Blocks'
import { Img } from '@/components/site/Img'
import { RichText } from '@/components/site/RichText'
import { getInsight, getInsights } from '@/lib/cms'
import { fmtDate, fullName, readingTime } from '@/lib/format'
import { INSIGHT_LABELS } from '@/lib/labels'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getInsight((await params).slug)
  if (!post) return {}
  const img = (post.meta?.image || post.coverImage) as Media | undefined
  return {
    title: post.meta?.title || post.title,
    description: post.meta?.description || post.excerpt,
    openGraph: { type: 'article', images: img && typeof img === 'object' && img.url ? [img.url] : undefined },
  }
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params
  const [post, all] = await Promise.all([getInsight(slug), getInsights(12)])
  if (!post) notFound()
  const authors = (post.authors || []).filter((a): a is Person => typeof a === 'object')
  const related = all.filter((p) => p.id !== post.id && p.category === post.category).concat(all.filter((p) => p.id !== post.id && p.category !== post.category)).slice(0, 3)

  return (
    <>
      <article>
        <header className="article-head">
          <div className="wrap wrap--narrow">
            <nav className="crumbs">
              <Link href="/insights">Insights</Link>
              <span aria-hidden>/</span>
              <Link href={`/insights?category=${post.category}`}>{INSIGHT_LABELS[post.category]}</Link>
            </nav>
            <h1>{post.title}</h1>
            <p className="lead" style={{ margin: '0 0 28px' }}>{post.excerpt}</p>
            <div className="byline">
              {authors.map((a) => (
                <span key={a.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  {a.photo && typeof a.photo === 'object' && <Img media={a.photo} sizes="40px" fallbackAlt={a.name} />}
                  <span><b>{fullName(a)}</b><br />{a.role}</span>
                </span>
              ))}
              <span>{fmtDate(post.publishedAt || post.createdAt)} · {readingTime(post.content)} min read</span>
            </div>
          </div>
        </header>
        {post.coverImage && typeof post.coverImage === 'object' && (
          <div className="wrap">
            <div className="article-cover">
              <Img media={post.coverImage} priority sizes="(min-width: 1240px) 1200px, 100vw" />
            </div>
          </div>
        )}
        <div className="wrap wrap--narrow" style={{ paddingBottom: 'clamp(64px,8vw,112px)' }}>
          <RichText data={post.content} />
        </div>
      </article>
      {related.length > 0 && (
        <section className="section section--tint">
          <div className="wrap">
            <div className="section-head"><div><span className="eyebrow">Keep reading</span><h2 className="h2">More insights</h2></div></div>
            <div className="cards">{related.map((p, i) => <InsightCard key={p.id} post={p} i={i} />)}</div>
          </div>
        </section>
      )}
      <CTA />
    </>
  )
}
