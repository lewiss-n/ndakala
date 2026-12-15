import 'server-only'
/**
 * One-time copy of articles and event photos from the firm's old WordPress website
 * (through its public WordPress API), so nothing is lost in the move.
 */
import { JSDOM } from 'jsdom'
import { getSetting, one, query, setSettings } from './db'
import { saveImage } from './files'
import { cleanHtml, textOf } from './html'

type WPPost = {
  slug: string
  date: string
  title: { rendered: string }
  content: { rendered: string }
  excerpt: { rendered: string }
  _embedded?: { 'wp:featuredmedia'?: { source_url?: string }[] }
}

const FORUMS = [
  { slug: 'tax-breakfast', name: 'Tax Breakfast Forum' },
  { slug: 'tax-forum', name: 'Compliance Forum' },
]

const decode = (html: string) => new JSDOM(`<body>${html}</body>`).window.document.body.textContent?.replace(/\s+/g, ' ').trim() || ''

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
  return Buffer.from(await res.arrayBuffer())
}

async function imageFrom(url?: string) {
  if (!url) return null
  try {
    return await saveImage(await download(url))
  } catch (e) {
    console.warn(`[import] skipped image ${url}: ${(e as Error).message}`)
    return null
  }
}

async function importArticles(base: string) {
  const posts: WPPost[] = []
  for (let page = 1; page < 10; page++) {
    const res = await fetch(`${base}/wp-json/wp/v2/posts?per_page=50&page=${page}&_embed=wp:featuredmedia`, { signal: AbortSignal.timeout(60_000) })
    if (res.status === 400) break // past the last page
    if (!res.ok) throw new Error(`the old website answered ${res.status}`)
    const batch = (await res.json()) as WPPost[]
    posts.push(...batch)
    if (batch.length < 50) break
  }
  let added = 0
  for (const post of posts) {
    if (await one('SELECT 1 FROM articles WHERE slug = $1', [post.slug])) continue
    const title = decode(post.title.rendered)
    const body = cleanHtml(cleanHTML(post.content.rendered))
    const raw = decode(post.excerpt.rendered)
    const cutShort = /\[(…|\.\.\.)\]\s*$/.test(raw)
    let excerpt = trimTo(raw.replace(/\s*\[(…|\.\.\.)\]\s*$/, '').trim() || textOf(body), 220)
    if (cutShort && !excerpt.endsWith('…')) excerpt = excerpt.replace(/[,;:.\s]+$/, '') + '…'
    const cover = await imageFrom(post._embedded?.['wp:featuredmedia']?.[0]?.source_url)
    await query(
      `INSERT INTO articles (slug, title, excerpt, body, cover, category, published, published_at) VALUES ($1,$2,$3,$4,$5,$6,TRUE,$7) ON CONFLICT (slug) DO NOTHING`,
      [post.slug, title, excerpt, body, cover, guessCategory(title, post.slug), new Date(post.date + '+03:00').toISOString()],
    )
    added++
  }
  return added
}

async function importGalleries(base: string) {
  for (const f of FORUMS) {
    if (await one('SELECT 1 FROM gallery WHERE forum = $1', [f.name])) continue
    const res = await fetch(`${base}/wp-json/wp/v2/pages?slug=${f.slug}&_fields=content`, { signal: AbortSignal.timeout(60_000) })
    if (!res.ok) continue
    const [page] = (await res.json()) as { content: { rendered: string } }[]
    if (!page) continue
    const doc = new JSDOM(`<body>${page.content.rendered}</body>`).window.document
    const urls = [...new Set(Array.from(doc.querySelectorAll('a[href*="wp-content/uploads"]')).map((a) => a.getAttribute('href') || ''))].filter((u) => /\.(jpe?g|png|webp)$/i.test(u))
    let sort = 0
    for (const u of urls.slice(0, 9)) {
      const file = await imageFrom(u)
      if (file) await query('INSERT INTO gallery (forum, filename, sort) VALUES ($1, $2, $3)', [f.name, file, sort++])
    }
  }
}

/** Runs in the background after start-up until it has succeeded once. */
export async function importFromWordPress(): Promise<string> {
  const base = (process.env.WORDPRESS_IMPORT_URL ?? 'https://ndakalaadvisory.co.ke').replace(/\/$/, '')
  if (!base) return 'skipped: WORDPRESS_IMPORT_URL is empty'
  const done = await getSetting('wordpress_import_done')
  if (done) return `already done on ${done}`
  try {
    console.log(`[import] copying articles and event photos from ${base}…`)
    const n = await importArticles(base)
    await importGalleries(base)
    await setSettings({ wordpress_import_done: new Date().toISOString() })
    console.log(`[import] done: ${n} articles copied`)
    return `done: ${n} articles copied`
  } catch (e) {
    console.warn(`[import] could not reach the old website (${(e as Error).message}). It will try again on the next restart.`)
    return `failed: ${(e as Error).message}`
  }
}
