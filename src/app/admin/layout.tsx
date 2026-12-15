import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { dmSans, poppins } from '../(frontend)/fonts'
import './admin.css'

export const metadata: Metadata = {
  title: { default: 'Admin', template: '%s · Ndakala Admin' },
  robots: { index: false, follow: false },
  icons: { icon: '/brand/mark.svg' },
}
export const viewport: Viewport = { themeColor: '#0b1730' }
export const dynamic = 'force-dynamic'

export default function AdminRoot({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${dmSans.variable}`}>
      <body className="adm">{children}</body>
    </html>
  )
}
