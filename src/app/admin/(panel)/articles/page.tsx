import Link from 'next/link'
import { listArticles } from '@/lib/articles'
import { fmtDate } from '@/lib/format'
import { INSIGHT_LABELS } from '@/lib/labels'
import { imageUrl } from '@/lib/urls'
import { Card, Empty, Flash, PageHead, Status } from '../ui'

export const metadata = { title: 'Articles' }

export default async function Articles({ searchParams }: { searchParams: Promise<{ saved?: string; live?: string; deleted?: string; q?: string }> }) {
  const sp = await searchParams
  const q = (sp.q ?? '').trim().toLowerCase()
  const all = await listArticles()
  const list = q ? all.filter((a) => a.title.toLowerCase().includes(q)) : all
  const future = (iso: string) => new Date(iso).getTime() > Date.now()

  return (
    <>
      <PageHead title="Articles" sub={`${all.length} article${all.length === 1 ? '' : 's'} on the blog`} action={<Link href="/admin/articles/new" className="btn btn--primary">+ Write an article</Link>} />
      {sp.saved && <Flash>{sp.live === '1' ? <>“{sp.saved}” is on the website.</> : <>“{sp.saved}” is saved as a draft. It’s not on the website yet.</>}</Flash>}
      {sp.deleted && <Flash>Article deleted.</Flash>}

      {all.length > 8 && (
        <form className="search" role="search">
          <input name="q" defaultValue={sp.q} placeholder="Find an article by its headline" className="field" aria-label="Search articles" />
          <button className="btn btn--ghost">Search</button>
        </form>
      )}

      {list.length === 0 ? (
        <Empty title={q ? 'No articles match' : 'No articles yet'} text={q ? 'Try different words.' : 'Write your first article and it will appear on the Insights page.'} action={!q && <Link href="/admin/articles/new" className="btn btn--primary">+ Write an article</Link>} />
      ) : (
        <Card className="list">
          {list.map((a) => (
            <Link key={a.id} href={`/admin/articles/${a.id}`} className="row">
              <span className="row__thumb">{a.cover ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={imageUrl(a.cover, 'sm')} alt="" /> : null}</span>
              <span className="row__main">
                <b>{a.title}</b>
                <span className="muted">{INSIGHT_LABELS[a.category] ?? a.category} · {fmtDate(a.published_at, { day: 'numeric', month: 'short', year: 'numeric' })}{a.featured ? ' · ★ Homepage highlight' : ''}</span>
              </span>
              <Status live={a.published} label={a.published && future(a.published_at) ? 'Scheduled' : undefined} />
              <span className="row__go">Edit</span>
            </Link>
          ))}
        </Card>
      )}
    </>
  )
}
