import { ready } from './db'

declare global {
  // eslint-disable-next-line no-var
  var __ndkStarted: boolean | undefined
}

/** Waits for the database (it may still be starting), brings the tables up to date, then copies old content once. */
export async function startup() {
  if (globalThis.__ndkStarted) return
  globalThis.__ndkStarted = true
  if (!process.env.DATABASE_URL && !process.env.POSTGRES_URL) {
    console.error('[db] DATABASE_URL is not set: the website cannot start without its database.')
    return
  }
  for (let attempt = 1; ; attempt++) {
    try {
      await ready()
      console.log('[db] connected, tables up to date')
      break
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      if (attempt >= 30 || msg.startsWith('Migration')) {
        console.error('[db] could not get the database ready:', msg)
        throw e
      }
      console.warn(`[db] waiting for the database (attempt ${attempt}): ${msg}`)
      await new Promise((r) => setTimeout(r, 2000))
    }
  }
  // On Vercel a background task is frozen as soon as a request finishes, so the copy runs
  // from /api/cron/import there instead (see vercel.json).
  if (process.env.VERCEL) return
  const { importFromWordPress } = await import('./wordpress')
  void importFromWordPress()
}
