import { notFound } from 'next/navigation'
import { getArticle } from '@/lib/articles'
import { deleteArticleAction } from '../../../actions'
import { ArticleForm } from '../../_c/ArticleForm'
import { ConfirmButton } from '../../ConfirmButton'
import { PageHead, Status } from '../../ui'

export const metadata = { title: 'Edit article' }

export default async function EditArticle({ params }: { params: Promise<{ id: string }> }) {
  const a = await getArticle(Number((await params).id))
  if (!a) notFound()
  return (
    <>
      <PageHead
        title="Edit article"
        back={{ href: '/admin/articles', label: 'Articles' }}
        sub={<Status live={a.published} />}
        action={a.published ? <a className="btn btn--ghost" href={`/insights/${a.slug}`} target="_blank">View on website ↗</a> : undefined}
      />
      <ArticleForm article={a} />
      <form action={deleteArticleAction} className="danger">
        <input type="hidden" name="id" value={a.id} />
        <ConfirmButton className="btn btn--danger" message="Delete this article for good? This can’t be undone.">Delete this article</ConfirmButton>
      </form>
    </>
  )
}
