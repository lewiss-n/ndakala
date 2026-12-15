import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CTA, InsightCard } from '@/components/site/Blocks'
import { Img, Prose } from '@/components/site/Img'
import { getLiveArticle, listArticles } from '@/lib/articles'
import { imageUrl } from '@/lib/urls'
import { fmtDate, readingTime } from '@/lib/format'
import { INSIGHT_LABELS } from '@/lib/labels'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getLiveArticle((await params).slug)
  if (!post) return {}
  return { title: post.title, description: post.excerpt, openGraph: { type: 'article', siteName: 'Ndakala Advisory', locale: 'en_KE', images: [post.cover ? imageUrl(post.cover) : '/brand/og-default.jpg'] } }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const [post, all] = await Promise.all([getLiveArticle(slug), listArticles({ live: true, limit: 12 })])
  if (!post) notFound()
  const related = all
    .filter((p) => p.id !== post.id && p.category === post.category)
    .concat(all.filter((p) => p.id !== post.id && p.category !== post.category))
    .slice(0, 3)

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
            {post.excerpt && <p className="lead" style={{ margin: '0 0 28px' }}>{post.excerpt}</p>}
            <div className="byline">
              {post.author && <b>{post.author}</b>}
              <span>{fmtDate(post.published_at)} · {readingTime(post.body)} min read</span>
            </div>
          </div>
        </header>
        {post.cover && (
          <div className="wrap">
            <div className="article-cover">
              <Img src={imageUrl(post.cover)} alt="" priority sizes="(min-width: 1240px) 1200px, 100vw" />
            </div>
          </div>
        )}
        <div className="wrap wrap--narrow" style={{ paddingBottom: 'clamp(64px,8vw,112px)' }}>
          <Prose html={post.body} />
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
