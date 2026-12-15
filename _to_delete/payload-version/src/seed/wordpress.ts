/**
 * Copies articles and event photos from the firm's old WordPress website
 * (through its public WordPress API), so nothing is lost in the move.
 */
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import type { Payload } from 'payload'
import { articleEditor } from '../fields/richText'

const ctx = { disableRevalidate: true }

type WPPost = {
  slug: string
  date: string
  title: { rendered: string }
  content: { rendered: string }
  excerpt: { rendered: string }
  _embedded?: { 'wp:featuredmedia'?: { source_url?: string; alt_text?: string }[] }
}

const text = (html: string) => new JSDOM(`<body>${html}</body>`).window.document.body.textContent?.replace(/\s+/g, ' ').trim() || ''

function trimTo(s: string, n: number) {
  if (s.length <= n) return s
  const cut = s.slice(0, n)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…'
}

function guessCategory(title: string, slug: string) {
  const t = `${title} ${slug}`.toLowerCase()
  if (/cyber|\bai\b|-ai-|digital|it risk|it-risks|virtual asset|vasp|technology/.test(t)) return 'technology'
  if (/governance|regulator|taskforce|religious|pbo|public benefit|board|politics|mental health/.test(t)) return 'governance'
  if (/audit|ifrs|accounting|financial statements|pension/.test(t)) return 'audit'
  if (/tax|vat|levy|kra|finance bill|income|expense|compliance|oil price|sacco/.test(t)) return 'tax'
  if (/praxity|alliance/.test(t)) return 'news'
  return 'advisory'
}

/** Strips WordPress page-builder markup down to clean article HTML. */
function cleanHTML(html: string) {
  const dom = new JSDOM(`<body>${html}</body>`)
  const doc = dom.window.document
  doc.querySelectorAll('script, style, img, figure, iframe, svg, noscript, form, button').forEach((el) => el.remove())
  const rename = (from: string, to: string) =>
    doc.querySelectorAll(from).forEach((el) => {
      const n = doc.createElement(to)
      n.innerHTML = el.innerHTML
      el.replaceWith(n)
    })
  rename('h1', 'h2')
  rename('h5', 'h4')
  rename('h6', 'h4')
  rename('b', 'strong')
  rename('i', 'em')
  // Pasted text often uses line breaks and "•" characters instead of real paragraphs and lists
  doc.querySelectorAll('p').forEach((p) => {
    if (!p.querySelector('br')) return
    const parts = p.innerHTML.split(/<br\s*\/?>/i).map((x) => x.trim()).filter(Boolean)
    const out: Element[] = []
    let para: string[] = []
    let list: Element | null = null
    const flush = () => {
      if (para.length) {
        const np = doc.createElement('p')
        np.innerHTML = para.join(' ')
        out.push(np)
        para = []
      }
    }
    for (const part of parts) {
      const m = part.match(/^(?:•|·|&bull;|-|–)\s*(.*)$/)
      if (m) {
        flush()
        if (!list) {
          list = doc.createElement('ul')
          out.push(list)
        }
        const li = doc.createElement('li')
        li.innerHTML = m[1]
        list.appendChild(li)
      } else {
        list = null
        para.push(part)
      }
    }
    flush()
    p.replaceWith(...out)
  })
  // unwrap layout wrappers
  doc.querySelectorAll('div, span, section, article').forEach((el) => el.replaceWith(...Array.from(el.childNodes)))
  doc.querySelectorAll('*').forEach((el) => {
    for (const a of Array.from(el.attributes)) if (!(el.tagName === 'A' && a.name === 'href')) el.removeAttribute(a.name)
  })
  // a paragraph that is only bold text is really a subheading
  doc.querySelectorAll('p').forEach((p) => {
    const only = p.children.length === 1 && p.children[0].tagName === 'STRONG' && p.textContent?.trim() === p.children[0].textContent?.trim()
    const t = p.textContent?.trim() || ''
    if (only && t.length > 0 && t.length < 90) {
      const h = doc.createElement('h3')
      h.textContent = t
      p.replaceWith(h)
    } else if (!t) p.remove()
  })
  return doc.body.innerHTML
}

async function download(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) })
  if (!res.ok) throw new Error(`${res.status} for ${url}`)
  const data = Buffer.from(await res.arrayBuffer())
  const name = decodeURIComponent(url.split('/').pop() || 'image.jpg').split('?')[0]
  return { data, mimetype: res.headers.get('content-type')?.split(';')[0] || 'image/jpeg', name, size: data.length }
}

async function uploadFromUrl(payload: Payload, url: string, alt: string) {
  try {
    const file = await download(url)
    const doc = await payload.create({ collection: 'media', data: { alt }, file, context: ctx })
    return doc.id as number
  } catch (err) {
    payload.logger.warn(`[content] Skipped image ${url}: ${(err as Error).message}`)
    return undefined
  }
}

export async function importWordPress(payload: Payload, site: string, log: (m: string) => void) {
  const base = site.replace(/\/$/, '')
  const posts: WPPost[] = []
  for (let page = 1; page < 10; page++) {
    const res = await fetch(`${base}/wp-json/wp/v2/posts?per_page=50&page=${page}&_embed=wp:featuredmedia`, { signal: AbortSignal.timeout(60_000) })
    if (res.status === 400) break // past the last page
    if (!res.ok) throw new Error(`The old website answered ${res.status}`)
    const batch = (await res.json()) as WPPost[]
    posts.push(...batch)
    if (batch.length < 50) break
  }

  const editorConfig = await editorConfigFactory.fromEditor({ config: payload.config, editor: articleEditor })
  let added = 0
  for (const post of posts) {
    const exists = await payload.count({ collection: 'insights', where: { slug: { equals: post.slug } } })
    if (exists.totalDocs) continue
    const title = text(post.title.rendered)
    const html = cleanHTML(post.content.rendered)
    const content = convertHTMLToLexical({ editorConfig, html, JSDOM })
    const rawExcerpt = text(post.excerpt.rendered)
    const cutShort = /\[(…|\.\.\.)\]\s*$/.test(rawExcerpt)
    let excerpt = trimTo(rawExcerpt.replace(/\s*\[(…|\.\.\.)\]\s*$/, '').trim() || text(html), 220)
    if (cutShort && !excerpt.endsWith('…')) excerpt = excerpt.replace(/[,;:.\s]+$/, '') + '…'
    const media = post._embedded?.['wp:featuredmedia']?.[0]
    const coverImage = media?.source_url ? await uploadFromUrl(payload, media.source_url, media.alt_text || title) : undefined

    await payload.create({
      collection: 'insights',
      context: ctx,
      data: {
        title,
        slug: post.slug,
        excerpt,
        category: guessCategory(title, post.slug),
        publishedAt: new Date(post.date).toISOString(),
        coverImage,
        content,
        _status: 'published',
      } as any,
    })
    added += 1
    if (added % 5 === 0) log(`…${added} articles so far`)
  }
  return added
}

/** Downloads the first few photos from a gallery page on the old site. */
export async function wpGallery(payload: Payload, site: string, slug: string, name: string, max: number) {
  try {
    const res = await fetch(`${site.replace(/\/$/, '')}/wp-json/wp/v2/pages?slug=${slug}&_fields=content`, { signal: AbortSignal.timeout(60_000) })
    if (!res.ok) return []
    const [page] = (await res.json()) as { content: { rendered: string } }[]
    if (!page) return []
    const doc = new JSDOM(`<body>${page.content.rendered}</body>`).window.document
    const urls = Array.from(doc.querySelectorAll('a[href*="wp-content/uploads"]'))
      .map((a) => a.getAttribute('href') || '')
      .filter((u) => /\.(jpe?g|png|webp)$/i.test(u))
    const ids: number[] = []
    for (const u of [...new Set(urls)].slice(0, max)) {
      const id = await uploadFromUrl(payload, u, `${name} at Ndakala Advisory`)
      if (id) ids.push(id)
    }
    return ids
  } catch {
    return []
  }
}
