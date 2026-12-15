const tz = 'Africa/Nairobi'

export const fmtDate = (d?: string | null, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  d ? new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...opts }).format(new Date(d)) : ''

export const fmtTime = (d?: string | null) =>
  d ? new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(d)).toLowerCase() : ''

export const dayNum = (d: string) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, day: '2-digit' }).format(new Date(d))
export const monthShort = (d: string) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, month: 'short', year: 'numeric' }).format(new Date(d))

export const kes = (n?: number | null) => (n ? `KES ${n.toLocaleString('en-KE')}` : 'Free')

export const fullName = (p: { honorific?: string | null; name: string }) => (p.honorific ? `${p.honorific} ${p.name}` : p.name)

export const readingTime = (content: unknown) => {
  const words = JSON.stringify(content ?? '').replace(/"[a-zA-Z]+":/g, ' ').split(/\s+/).length
  return Math.max(2, Math.round(words / 230))
}
