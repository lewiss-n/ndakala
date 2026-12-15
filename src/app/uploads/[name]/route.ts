import { readUpload } from '@/lib/files'

// File names are random and never reused, so browsers can keep them for a year.
export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  const buf = await readUpload((await ctx.params).name)
  if (!buf) return new Response('Not found', { status: 404 })
  return new Response(new Uint8Array(buf), { headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': 'public, max-age=31536000, immutable',
      // Lets Vercel's CDN keep photos too (the demo), so each is read from storage only once.
      'CDN-Cache-Control': 'public, max-age=31536000, immutable',
    } })
}
