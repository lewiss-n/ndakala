import { ArticleForm } from '../../_c/ArticleForm'
import { PageHead } from '../../ui'

export const metadata = { title: 'New article' }

export default function NewArticle() {
  return (
    <>
      <PageHead title="Write an article" back={{ href: '/admin/articles', label: 'Articles' }} />
      <ArticleForm />
    </>
  )
}
