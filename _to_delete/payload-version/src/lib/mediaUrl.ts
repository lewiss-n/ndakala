/** Turns "https://site/api/media/file/x.webp" into "/api/media/file/x.webp" so Next.js can optimise it. */
export const relativeUrl = (url: string) => {
  if (url.startsWith('/')) return url
  try {
    const u = new URL(url)
    return `${u.pathname}${u.search}`
  } catch {
    return url
  }
}
