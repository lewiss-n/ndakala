import { notFound, permanentRedirect } from 'next/navigation'
import { getLiveArticle } from '@/lib/articles'

/**
 * Old website articles lived at /article-name/. Send those visitors (and Google) to /insights/article-name.
 * Anything else shows the branded "page not found" screen.
 */
export default async function CatchAll({ params }: { params: Promise<{ rest: string[] }> }) {
  const { rest } = await params
  if (rest.length === 1) {
    const post = await getLiveArticle(rest[0])
    if (post) permanentRedirect(`/insights/${post.slug}`)
  }
  notFound()
}
