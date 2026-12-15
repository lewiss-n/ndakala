/** Used by Docker to check the app is up. */
export const dynamic = 'force-dynamic'
export function GET() {
  return Response.json({ ok: true })
}
