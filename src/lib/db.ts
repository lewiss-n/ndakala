import 'server-only'
import crypto from 'node:crypto'
import pg from 'pg'
import { MIGRATIONS } from './migrations'

// COUNT() and BIGINT come back as strings by default; every value here fits in a JS number.
pg.types.setTypeParser(pg.types.builtins.INT8, (v) => Number.parseInt(v, 10))

export type Queryable = Pick<pg.PoolClient, 'query'>

declare global {
  // eslint-disable-next-line no-var
  var __ndkPool: pg.Pool | undefined
  // eslint-disable-next-line no-var
  var __ndkReady: Promise<void> | undefined
}

/** All of the website's tables live in their own "site" schema. */
const SCHEMA = 'site'

/**
 * The database address. Neon (the Vercel demo) gives two: a pooled one, whose pooler refuses the
 * search_path setting below, and a direct ("unpooled") one, which is used when present.
 * A Neon pooled address on its own is turned into the direct one (its host without "-pooler").
 * On the VPS only DATABASE_URL is set, so nothing changes there.
 */
export function databaseUrl() {
  const url =
    process.env.DATABASE_URL_UNPOOLED ||
    process.env.POSTGRES_URL_NON_POOLING ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    ''
  return url.replace(/@([^/@:]+)-pooler\.([^/@:]*neon\.tech)/, '@$1.$2')
}

function createPool() {
  const connectionString = databaseUrl()
  if (!connectionString) throw new Error('DATABASE_URL is not set. Point it at the PostgreSQL database, e.g. postgres://user:pass@db:5432/ndakala')
  const p = new pg.Pool({
    connectionString,
    // Each Vercel function keeps its own pool, so keep them small there.
    max: Number(process.env.DATABASE_POOL_SIZE || (process.env.VERCEL ? 3 : 10)),
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
    statement_timeout: 15_000,
    options: `-c search_path=${SCHEMA}`,
    application_name: 'ndakala-web',
  })
  p.on('error', (err) => console.error('[db] idle client error:', err.message))
  return p
}

export function pool(): pg.Pool {
  if (!globalThis.__ndkPool) globalThis.__ndkPool = createPool()
  return globalThis.__ndkPool
}

/** Applies any migrations that haven't run yet, in one transaction. */
export async function migrate() {
  const client = await pool().connect()
  try {
    await client.query('BEGIN')
    await client.query('SELECT pg_advisory_xact_lock(482913)')
    await client.query(`CREATE SCHEMA IF NOT EXISTS ${SCHEMA}`)
    await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (id TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())`)
    const done = new Set((await client.query<{ id: string }>('SELECT id FROM schema_migrations')).rows.map((r) => r.id))
    for (const m of MIGRATIONS) {
      if (done.has(m.id)) continue
      try {
        await client.query(m.sql)
      } catch (e) {
        throw new Error(`Migration ${m.id} failed: ${e instanceof Error ? e.message : e}`)
      }
      await client.query('INSERT INTO schema_migrations (id) VALUES ($1)', [m.id])
      console.log(`[db] applied migration ${m.id}`)
    }
    await client.query(
      `INSERT INTO settings (key, value) VALUES ('session_secret', $1), ('password_version', '1') ON CONFLICT (key) DO NOTHING`,
      [crypto.randomBytes(32).toString('hex')],
    )
    await client.query('COMMIT')
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {})
    throw e
  } finally {
    client.release()
  }
}

/** Resolves once the schema is up to date. Every query waits for it. */
export function ready(): Promise<void> {
  if (!globalThis.__ndkReady) {
    globalThis.__ndkReady = migrate().catch((e) => {
      globalThis.__ndkReady = undefined // try again on the next request
      throw e
    })
  }
  return globalThis.__ndkReady
}

export async function query<T extends pg.QueryResultRow = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<T[]> {
  await ready()
  return (await pool().query<T>(sql, params)).rows
}

export async function one<T extends pg.QueryResultRow = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<T | null> {
  return (await query<T>(sql, params))[0] ?? null
}

export async function getSetting(key: string) {
  return (await one<{ value: string }>('SELECT value FROM settings WHERE key = $1', [key]))?.value ?? ''
}

export async function setSettings(values: Record<string, string>) {
  const keys = Object.keys(values)
  if (!keys.length) return
  await query(
    `INSERT INTO settings (key, value) SELECT * FROM unnest($1::text[], $2::text[]) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
    [keys, keys.map((k) => values[k])],
  )
}
