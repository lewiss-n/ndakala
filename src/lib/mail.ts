import 'server-only'
import nodemailer, { type Transporter } from 'nodemailer'
import { isDemo } from './demo'

let transport: Transporter | null | undefined

function getTransport() {
  if (transport !== undefined) return transport
  if (!process.env.SMTP_HOST) return (transport = null)
  const port = Number(process.env.SMTP_PORT || 587)
  transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  })
  return transport
}

/** Emails the firm about a new booking, application or message. Never throws. */
export async function notifyFirm(subject: string, lines: (string | false | null | undefined)[], replyTo?: string) {
  const t = getTransport()
  const to = process.env.NOTIFY_EMAIL
  if (!t || !to) return
  const site = process.env.SERVER_URL?.replace(/\/$/, '') || ''
  try {
    await t.sendMail({
      from: `"Ndakala Advisory Website" <${process.env.EMAIL_FROM || 'website@ndakalaadvisory.co.ke'}>`,
      to,
      replyTo,
      subject: isDemo() ? `[Demo website] ${subject}` : subject,
      text: [...lines.filter(Boolean), '', site ? `Open the admin panel: ${site}/admin` : 'Sign in to the admin panel to see it.'].join('\n'),
    })
  } catch (e) {
    console.error('[mail] could not send:', e instanceof Error ? e.message : e)
  }
}
