/** Runs once when the server starts: database tables first, then a one-time copy of the old site's articles. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return
  if (process.env.NEXT_PHASE === 'phase-production-build') return
  const { startup } = await import('./lib/startup')
  await startup()
}
