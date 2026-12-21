import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { site } from '@/content/firm'
import { mainMenu } from '@/content/menu'
import { isDemo } from '@/lib/demo'
import { siteUrl } from '@/lib/siteUrl'
import { dmSans, poppins } from './fonts'
import './globals.css'

/** Pages read articles, trainings and jobs straight from the database, so changes show at once. */
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
  metadataBase: new URL(await siteUrl()),
  title: { default: 'Ndakala Advisory | Audit, Tax & Advisory in Kenya and Uganda', template: '%s | Ndakala Advisory' },
  description:
    'Ndakala Advisory LLP offers audit, tax, advisory and consulting services in Kenya, Uganda and across Africa. An independent member of Praxity Global Alliance.',
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/brand/mark.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
  // The picture shown when a link to the site is shared on WhatsApp, LinkedIn, X or Facebook.
  // Articles and trainings with a cover photo use their own photo instead.
  openGraph: {
    type: 'website',
    siteName: 'Ndakala Advisory',
    locale: 'en_KE',
    images: [{ url: '/brand/og-default.jpg', width: 1200, height: 630, alt: 'Ndakala Advisory: audit, tax, advisory and consulting' }],
  },
  twitter: { card: 'summary_large_image' },
  // Keep the demo out of search results so it never competes with the real website.
  robots: isDemo() ? { index: false, follow: false } : undefined,
  }
}

export const viewport: Viewport = { themeColor: '#0A2C5F' }

export default function Layout({ children }: { children: ReactNode }) {
  const wa = site.whatsapp.replace(/\D/g, '')

  return (
    <html lang="en" className={`${poppins.variable} ${dmSans.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {isDemo() && (
          <p className="demo-bar" role="note">
            Demo website. Messages, bookings and job applications sent here are for testing only.
          </p>
        )}
        <Header menu={mainMenu()} />
        <main id="main">{children}</main>
        <Footer />
        {wa && (
          <a className="wa" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.24.68-1.42 1.3-1.96 1.35-.5.05-1.13.07-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.92-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.7-.17 1.38z" />
            </svg>
          </a>
        )}
      </body>
    </html>
  )
}
