import { notFound, permanentRedirect } from 'next/navigation'
import { getInsight } from '@/lib/cms'

/**
 * Old website articles lived at /article-name/. Send those visitors (and Google) to /insights/article-name.
 * Anything else shows the branded "page not found" screen.
 */
export default async function CatchAll({ params }: { params: Promise<{ rest: string[] }> }) {
  const { rest } = await params
  if (rest.length === 1) {
    const post = await getInsight(rest[0])
    if (post) permanentRedirect(`/insights/${post.slug}`)
  }
  notFound()
}
