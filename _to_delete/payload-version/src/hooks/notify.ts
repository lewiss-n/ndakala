import type { CollectionAfterChangeHook } from 'payload'

type Builder = (doc: Record<string, any>) => { subject: string; lines: [string, string | undefined | null][] }

const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** Emails the firm whenever something new arrives in the inbox. */
export const notifyFirm =
  (build: Builder, adminPath: string): CollectionAfterChangeHook =>
  async ({ doc, operation, req }) => {
    if (operation !== 'create') return doc
    const to = process.env.NOTIFY_EMAIL
    if (!to) return doc
    const { subject, lines } = build(doc)
    const link = `${process.env.SERVER_URL || ''}/admin/collections/${adminPath}/${doc.id}`
    const rows = lines
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#667085">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`)
      .join('')
    try {
      await req.payload.sendEmail({
        to,
        subject,
        html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#101828"><h2 style="font-size:18px">${esc(subject)}</h2><table>${rows}</table><p><a href="${link}">Open it in the admin panel</a></p></div>`,
      })
    } catch (err) {
      req.payload.logger.error({ err }, 'Could not send notification email')
    }
    return doc
  }
