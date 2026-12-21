'use client'
import { useActionState } from 'react'
import { INSIGHT_CATEGORIES } from '@/lib/labels'
import { saveArticleAction } from '../../actions'
import { CoverPhoto } from './CoverPhoto'
import { Editor } from './Editor'
import { Field } from './Field'
import { SaveBar } from './SaveBar'
import { useSubmit } from './useSubmit'

type A = { id: number; title: string; category: string; excerpt: string; body: string; cover: string | null; author: string; published: boolean; featured?: boolean; published_at: string }

export function ArticleForm({ article }: { article?: A }) {
  const [state, action, pending] = useActionState(saveArticleAction, undefined)
  const fe = state?.fieldErrors ?? {}
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Nairobi' })
  const date = article ? new Date(article.published_at).toLocaleDateString('en-CA', { timeZone: 'Africa/Nairobi' }) : today

  return (
    <form onSubmit={useSubmit(action)} className="form">
      {article && <input type="hidden" name="id" value={article.id} />}
      <div className="card stack">
        <Field label="Headline" htmlFor="title" error={fe.title}>
          <input id="title" name="title" className="field field--title" defaultValue={article?.title} placeholder="e.g. What the Finance Act 2026 means for employers" required />
        </Field>
        <Field label="Article" error={fe.body} hint="Write or paste your article. Use the buttons above the box for headings, lists and photos.">
          <Editor name="body" initial={article?.body} placeholder="Start writing here…" invalid={!!fe.body} />
        </Field>
      </div>

      <div className="card stack">
        <h2 className="title-sm">Cover photo</h2>
        <CoverPhoto initial={article?.cover} hint="Shown at the top of the article and on the Insights page. A wide photo works best." />
      </div>

      <div className="card grid2">
        <Field label="Topic" htmlFor="category" error={fe.category}>
          <select id="category" name="category" className="field" defaultValue={article?.category ?? ''}>
            <option value="" disabled>Choose a topic</option>
            {INSIGHT_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </Field>
        <Field label="Date" htmlFor="date" error={fe.date} hint="Leave as today, or pick a date in the future to publish it then.">
          <input id="date" name="date" type="date" className="field" defaultValue={date} />
        </Field>
        <Field label="Written by" htmlFor="author" optional>
          <input id="author" name="author" className="field" defaultValue={article?.author} placeholder="e.g. CPA Noah Ndakala" />
        </Field>
        <Field label="Short summary" htmlFor="excerpt" optional hint="One or two sentences shown under the headline. Leave empty and we’ll use the first lines of the article.">
          <textarea id="excerpt" name="excerpt" className="field" rows={3} defaultValue={article?.excerpt} maxLength={400} />
        </Field>
      </div>

      <div className="card">
        <label className="check">
          <input type="checkbox" name="featured" defaultChecked={article?.featured} />
          <span>
            <b>Show in the homepage highlights</b>
            <small>Shows this article in the slideshow at the top of the homepage. The four newest ticked articles are shown; untick older ones when they are no longer current.</small>
          </span>
        </label>
      </div>

      <SaveBar pending={pending} live={article?.published} error={state?.error} publishLabel="Publish article" what="the article" />
    </form>
  )
}
