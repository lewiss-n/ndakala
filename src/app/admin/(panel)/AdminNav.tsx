'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'
import { logoutAction } from '../actions'

const I: Record<string, ReactNode> = {
  home: <path d="M3 11 12 4l9 7M5 10v10h5v-6h4v6h5V10" />,
  articles: <path d="M5 4h11l3 3v13H5zM8 9h8M8 13h8M8 17h5" />,
  trainings: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  jobs: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  messages: <path d="M4 5h16v11H8l-4 4z" />,
  settings: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>,
  site: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  out: <path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" />,
}

const Ico = ({ name }: { name: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {I[name]}
  </svg>
)

export function AdminNav({ badges }: { badges: { trainings: number; jobs: number; messages: number } }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  const links = [
    { href: '/admin', label: 'Home', icon: 'home', exact: true },
    { href: '/admin/articles', label: 'Articles', icon: 'articles' },
    { href: '/admin/trainings', label: 'Trainings', icon: 'trainings', badge: badges.trainings },
    { href: '/admin/jobs', label: 'Jobs', icon: 'jobs', badge: badges.jobs },
    { href: '/admin/messages', label: 'Messages', icon: 'messages', badge: badges.messages },
  ]

  const nav = (
    <nav className="nav" aria-label="Admin">
      {links.map((l) => {
        const active = l.exact ? pathname === l.href : pathname.startsWith(l.href)
        return (
          <Link key={l.href} href={l.href} className={`nav__link${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
            <Ico name={l.icon} />
            {l.label}
            {l.badge ? <span className="nav__badge" title="New">{l.badge}</span> : null}
          </Link>
        )
      })}
      <div className="nav__foot">
        <Link href="/admin/settings" className={`nav__link${pathname.startsWith('/admin/settings') ? ' is-active' : ''}`}>
          <Ico name="settings" /> Password
        </Link>
        <a href="/" target="_blank" className="nav__link">
          <Ico name="site" /> View website
        </a>
        <form action={logoutAction}>
          <button className="nav__link">
            <Ico name="out" /> Sign out
          </button>
        </form>
      </div>
    </nav>
  )

  const total = badges.trainings + badges.jobs + badges.messages
  return (
    <>
      <div className="topbar">
        <Link href="/admin" aria-label="Admin home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-white.svg" alt="Ndakala Advisory" height={32} />
        </Link>
        <button className="topbar__menu" onClick={() => setOpen(true)} aria-label="Open menu">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          {total > 0 && <span className="topbar__dot" />}
        </button>
      </div>
      <aside className="side">
        <Link href="/admin" className="side__logo" aria-label="Admin home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-white.svg" alt="Ndakala Advisory" />
        </Link>
        {nav}
      </aside>
      <div className={`drawer${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="drawer__bg" onClick={() => setOpen(false)} />
        <aside className="drawer__panel">
          <button className="drawer__close" onClick={() => setOpen(false)} aria-label="Close menu">✕</button>
          {nav}
        </aside>
      </div>
    </>
  )
}
