import type { Metadata } from 'next'
import { Suspense } from 'react'
import { CTA, Empty, InsightCard, PageHero } from '@/components/site/Blocks'
import { InsightsFilter } from '@/components/site/InsightsGrid'
import { listArticles } from '@/lib/articles'

export const metadata: Metadata = { title: 'Insights', description: 'Tax alerts, audit and advisory insights and firm news from Ndakala Advisory.' }

export default async function InsightsPage() {
  const posts = await listArticles({ live: true })
  return (
    <>
      <PageHero eyebrow="Insights" title={<>Perspectives on tax, audit <em>and business.</em></>} lead="Timely analysis of regulatory change in Kenya and Uganda, from Finance Act updates to new reporting standards." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {posts.length ? (
            <Suspense>
              <InsightsFilter items={posts.map((p, i) => ({ category: p.category, node: <InsightCard key={p.id} post={p} i={i % 3} /> }))} />
            </Suspense>
          ) : (
            <Empty title="Insights are on their way." text="Our team is preparing the first articles. Subscribe below to get them in your inbox." />
          )}
        </div>
      </section>
      <CTA />
    </>
  )
}
