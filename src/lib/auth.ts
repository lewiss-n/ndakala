import 'server-only'
import crypto from 'node:crypto'
import { promisify } from 'node:util'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { one, query, setSettings } from './db'

const scrypt = promisify(crypto.scrypt) as (password: string, salt: string, keylen: number) => Promise<Buffer>

export const SESSION_COOKIE = 'ndk_admin'
const SESSION_DAYS = 7

async function authSettings() {
  const rows = await query<{ key: string; value: string }>(
    "SELECT key, value FROM settings WHERE key IN ('session_secret', 'password_version', 'admin_password_hash')",
  )
  const m = new Map(rows.map((r) => [r.key, r.value]))
  return {
    secret: process.env.SESSION_SECRET || m.get('session_secret') || '',
    version: m.get('password_version') || '1',
    passwordHash: m.get('admin_password_hash') || '',
  }
}

const sign = (data: string, secret: string) => crypto.createHmac('sha256', secret).update(data).digest('base64url')

export async function createSessionToken() {
  const { secret, version } = await authSettings()
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + SESSION_DAYS * 864e5, v: version })).toString('base64url')
  return `${payload}.${sign(payload, secret)}`
}

async function verifySessionToken(token: string | undefined) {
  if (!token) return false
  const [payload, sig] = token.split('.')
  if (!payload || !sig) return false
  const { secret, version } = await authSettings()
  const a = Buffer.from(sig)
  const b = Buffer.from(sign(payload, secret))
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString()) as { exp: number; v: string }
    return data.exp > Date.now() && data.v === version
  } catch {
    return false
  }
}

export async function isAdmin() {
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value)
}

/** Use at the top of every admin page, action and admin route. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login')
}

async function hashPassword(password: string, salt = crypto.randomBytes(16).toString('hex')) {
  return `${salt}:${(await scrypt(password, salt, 64)).toString('hex')}`
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && crypto.timingSafeEqual(x, y)
}

/**
 * The password from .env, unless it's still the example value or too short to be safe.
 * In that case the admin stays locked and the sign-in page explains what to change.
 */
function envAdminPassword() {
  const p = process.env.ADMIN_PASSWORD?.trim() || ''
  return p.length >= 10 && p !== 'change-me' ? p : ''
}

export async function checkPassword(password: string) {
  const { passwordHash } = await authSettings()
  if (passwordHash) {
    const [salt, hash] = passwordHash.split(':')
    return safeEqual((await hashPassword(password, salt)).split(':')[1], hash)
  }
  const envPassword = envAdminPassword()
  if (!envPassword) return false
  return safeEqual(await hashPassword(password, 'env'), await hashPassword(envPassword, 'env'))
}

export async function changePassword(newPassword: string) {
  const { version } = await authSettings()
  await setSettings({
    admin_password_hash: await hashPassword(newPassword),
    password_version: String(Number(version) + 1), // signs out every other session
  })
}

export async function passwordConfigured() {
  return Boolean((await authSettings()).passwordHash || envAdminPassword())
}

export async function isSecureRequest() {
  if (process.env.COOKIE_SECURE === 'true') return true
  if (process.env.COOKIE_SECURE === 'false') return false
  return (await headers()).get('x-forwarded-proto') === 'https'
}

/** Visitor IP for rate limits. Nginx Proxy Manager sets X-Real-IP itself, so it can't be faked. */
export async function clientIp() {
  const h = await headers()
  const real = h.get('x-real-ip')
  if (real) return real.trim()
  const xff = h.get('x-forwarded-for')
  if (xff) return xff.split(',').pop()!.trim()
  return 'local'
}

/** Counts one attempt for `key`; false once it's over `limit` within the window. */
export async function rateLimit(key: string, limit: number, windowMs: number) {
  const row = await one<{ count: number }>(
    `INSERT INTO rate_limits (key, count, reset_at) VALUES ($1, 1, now() + $2 * interval '1 millisecond')
     ON CONFLICT (key) DO UPDATE SET
       count    = CASE WHEN rate_limits.reset_at < now() THEN 1 ELSE rate_limits.count + 1 END,
       reset_at = CASE WHEN rate_limits.reset_at < now() THEN EXCLUDED.reset_at ELSE rate_limits.reset_at END
     RETURNING count`,
    [key, windowMs],
  )
  if (Math.random() < 0.02) await query('DELETE FROM rate_limits WHERE reset_at < now()').catch(() => {})
  return (row?.count ?? 0) <= limit
}

export async function isRateLimited(key: string, limit: number) {
  const row = await one<{ count: number }>('SELECT count FROM rate_limits WHERE key = $1 AND reset_at >= now()', [key])
  return (row?.count ?? 0) >= limit
}
