/**
 * Removes the parts of a text that were left empty: blank list items, empty lists and paragraphs,
 * and headings with nothing under them. Job adverts start from a template of headings
 * ("About the role", "What you'll do"…), so a section the firm doesn't fill in disappears
 * instead of showing as an empty heading on the website.
 * Works on HTML that cleanHtml has already tidied, so the tags are simple and predictable.
 */
export function dropEmptySections(html: string) {
  let out = html
  let prev = ''
  while (out !== prev) {
    prev = out
    out = out
      .replace(/<li>(?:\s|&nbsp;|<br\s*\/?>)*<\/li>/gi, '')
      .replace(/<(ul|ol|p|blockquote)>(?:\s|&nbsp;|<br\s*\/?>)*<\/\1>/gi, '')
  }
  // A heading is empty when the next thing after it is a heading of the same or a higher level
  // (h2 is higher than h3), or the end of the text.
  const parts = out.split(/(<h[2-4]>[\s\S]*?<\/h[2-4]>)/i)
  const level = (s: string) => {
    const m = /^<h([2-4])>/i.exec(s)
    return m ? Number(m[1]) : 0
  }
  const keep = parts.map(() => true)
  for (let i = parts.length - 1; i >= 0; i--) {
    const l = level(parts[i])
    if (!l) continue
    let j = i + 1
    while (j < parts.length && ((!level(parts[j]) && !parts[j].trim()) || (level(parts[j]) && !keep[j]))) j++
    if (j >= parts.length || (level(parts[j]) && level(parts[j]) <= l)) keep[i] = false
  }
  return parts.filter((_, i) => keep[i]).join('').trim()
}
