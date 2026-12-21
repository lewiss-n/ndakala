import 'server-only'
import { one, query } from './db'
import { toSlug } from './slug'

export type Article = {
  id: number
  slug: string
  title: string
  excerpt: string
  body: string
  cover: string | null
  category: string
  author: string
  published: boolean
  featured: boolean
  published_at: string
  updated_at: string
}

const COLS = `id, slug, title, excerpt, body, cover, category, author, published, featured, published_at::text, updated_at::text`
// Lists skip the body, which can be long.
const LIST_COLS = `id, slug, title, excerpt, '' AS body, cover, category, author, published, featured, published_at::text, updated_at::text`

export const listArticles = (opts: { live?: boolean; limit?: number; category?: string } = {}) =>
  query<Article>(
    `SELECT ${LIST_COLS} FROM articles
     WHERE ($1::boolean IS NULL OR (published AND published_at <= now()) = $1) AND ($3::text IS NULL OR category = $3)
     ORDER BY published_at DESC LIMIT $2`,
    [opts.live ?? null, opts.limit ?? 500, opts.category ?? null],
  )

/** The highlights at the top of the homepage: the newest featured articles, or the newest articles if none are featured. */
export async function getHighlights(limit = 4) {
  const featured = await query<Article>(`SELECT ${LIST_COLS} FROM articles WHERE featured AND published AND published_at <= now() ORDER BY published_at DESC LIMIT $1`, [limit])
  return featured.length ? featured : query<Article>(`SELECT ${LIST_COLS} FROM articles WHERE published AND published_at <= now() ORDER BY published_at DESC LIMIT $1`, [Math.min(limit, 3)])
}

export const getArticle = (id: number) => one<Article>(`SELECT ${COLS} FROM articles WHERE id = $1`, [id])

export const getLiveArticle = (slug: string) =>
  one<Article>(`SELECT ${COLS} FROM articles WHERE slug = $1 AND published AND published_at <= now()`, [slug])

export async function uniqueSlug(table: 'articles' | 'trainings' | 'jobs', title: string, exceptId?: number) {
  const base = toSlug(title)
  for (let i = 1; ; i++) {
    const slug = i === 1 ? base : `${base}-${i}`
    const taken = await one(`SELECT 1 FROM ${table} WHERE slug = $1 AND id <> $2`, [slug, exceptId ?? 0])
    if (!taken) return slug
  }
}

export type ArticleInput = Omit<Article, 'id' | 'slug' | 'updated_at'>

export async function saveArticle(input: ArticleInput, id?: number) {
  const slug = await uniqueSlug('articles', input.title, id)
  const v = [slug, input.title, input.excerpt, input.body, input.cover, input.category, input.author, input.published, input.published_at, input.featured]
  if (id) {
    // The address stays the same once published, so shared links keep working.
    const row = await one<{ id: number }>(
      `UPDATE articles SET slug = CASE WHEN published THEN slug ELSE $1 END, title = $2, excerpt = $3, body = $4, cover = $5, category = $6,
       author = $7, published = $8, published_at = $9, featured = $10, updated_at = now() WHERE id = $11 RETURNING id`,
      [...v, id],
    )
    return row?.id
  }
  const row = await one<{ id: number }>(
    `INSERT INTO articles (slug, title, excerpt, body, cover, category, author, published, published_at, featured) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING id`,
    v,
  )
  return row?.id
}

export const deleteArticle = (id: number) => query('DELETE FROM articles WHERE id = $1', [id])
