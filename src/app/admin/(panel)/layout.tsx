import type { ReactNode } from 'react'
import { requireAdmin } from '@/lib/auth'
import { counts } from '@/lib/inbox'
import { AdminNav } from './AdminNav'

export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAdmin()
  const c = await counts()
  return (
    <div className="shell">
      <AdminNav badges={{ trainings: c.bookings, jobs: c.applications, messages: c.messages }} />
      <main className="main">{children}</main>
    </div>
  )
}
