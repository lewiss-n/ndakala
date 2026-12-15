import 'server-only'
import sanitizeHtml from 'sanitize-html'

/**
 * Keeps only simple article formatting: headings, paragraphs, bold, italic, lists, links,
 * quotes, tables and our own uploaded photos. Everything else (fonts, colours, scripts) is removed,
 * so nothing pasted from Word or a website can change how the site looks.
 */
export function cleanHtml(dirty: string) {
  return sanitizeHtml(dirty, {
    allowedTags: ['p', 'h2', 'h3', 'h4', 'strong', 'em', 'u', 's', 'ul', 'ol', 'li', 'a', 'blockquote', 'br', 'hr', 'img', 'figure', 'figcaption', 'table', 'thead', 'tbody', 'tr', 'th', 'td'],
    allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt'], td: ['colspan', 'rowspan'], th: ['colspan', 'rowspan'] },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowedSchemesByTag: { img: [] },
    exclusiveFilter: (frame) => (frame.tag === 'img' && !/^\/uploads\/[a-f0-9]{24}(-sm)?\.webp$/.test(frame.attribs.src || '')) || (frame.tag === 'p' && !frame.text.trim() && !frame.mediaChildren.length),
    transformTags: {
      h1: 'h2',
      h5: 'h4',
      h6: 'h4',
      b: 'strong',
      i: 'em',
      div: 'p',
      a: (tagName, attribs) => {
        const external = /^https?:/i.test(attribs.href || '')
        return { tagName, attribs: { href: attribs.href || '', ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) } }
      },
    },
  }).trim()
}

/** Plain text from HTML, for summaries and search. */
export const textOf = (html: string) => sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, ' ').trim()

/** Turns plain text with blank lines into paragraphs (for older or pasted text). */
export const paragraphs = (text: string) =>
  text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${sanitizeHtml(p, { allowedTags: [], allowedAttributes: {} }).replace(/\n/g, '<br>')}</p>`)
    .join('')
