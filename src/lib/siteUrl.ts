import { headers } from 'next/headers'

/** The site's public address: SERVER_URL if set, otherwise whatever address the visitor used. */
export async function siteUrl() {
  if (process.env.SERVER_URL) return process.env.SERVER_URL.replace(/\/$/, '')
  const h = await headers()
  const host = h.get('x-forwarded-host') || h.get('host') || 'localhost:3000'
  const proto = h.get('x-forwarded-proto') || (host.startsWith('localhost') ? 'http' : 'https')
  return `${proto}://${host}`
}
