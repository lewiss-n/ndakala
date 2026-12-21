'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { MenuItem } from '@/content/menu'

/**
 * Main menu. On desktop each item opens a drop-down (on hover, focus or click);
 * on phones the menu slides in and each item expands in place.
 */
export function Header({ menu }: { menu: MenuItem[] }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false) // mobile menu
  const [drop, setDrop] = useState<string | null>(null) // desktop drop-down
  const [expanded, setExpanded] = useState<string | null>(null) // mobile accordion
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setDrop(null)
  }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrop(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const enter = (label: string) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setDrop(label), 80)
  }
  const leave = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setDrop(null), 160)
  }

  const isActive = (item: MenuItem) => {
    const base = item.href.split(/[?#]/)[0]
    if (base === '/' || !base) return false
    if (pathname === base || pathname.startsWith(`${base}/`)) return true
    return item.columns?.some((c) => [c.href, ...c.links.map((l) => l.href)].some((h) => h && h.split(/[?#]/)[0] !== '/' && pathname.startsWith(h.split(/[?#]/)[0]))) ?? false
  }
  const solid = true

  return (
    <header className={`header${scrolled || open || drop ? ' is-scrolled' : ''}${solid ? ' is-solid' : ''}${open ? ' menu-open' : ''}`}>
      <div className="wrap header__inner">
        <Link href="/" className="header__logo" aria-label="Ndakala Advisory home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.svg" alt="Ndakala Advisory" width={168} height={45} />
        </Link>
        <nav className="nav" aria-label="Main">
          {menu.map((item) =>
            item.columns ? (
              <div key={item.label} className={`nav__item${drop === item.label ? ' is-open' : ''}`} onMouseEnter={() => enter(item.label)} onMouseLeave={leave}>
                <Link href={item.href} aria-current={isActive(item) ? 'page' : undefined} onFocus={() => setDrop(item.label)}>
                  {item.label}
                </Link>
                <button
                  className="nav__caret"
                  aria-label={`${item.label} menu`}
                  aria-expanded={drop === item.label}
                  onClick={() => setDrop(drop === item.label ? null : item.label)}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                </button>
                <div className={`drop drop--${item.columns.length > 2 ? 'mega' : 'small'}`} onMouseEnter={() => enter(item.label)}>
                  <div className="wrap drop__inner">
                    <div className="drop__intro">
                      <Link href={item.href} className="drop__title">{item.label} <span aria-hidden>→</span></Link>
                      {item.intro && <p>{item.intro}</p>}
                    </div>
                    <div className="drop__cols" style={{ ['--cols' as string]: item.columns.length }}>
                      {item.columns.map((col, i) => (
                        <div key={col.title ?? i} className="drop__col">
                          {col.title && (col.href ? <Link href={col.href} className="drop__head">{col.title}</Link> : <span className="drop__head">{col.title}</span>)}
                          <ul>
                            {col.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} onClick={() => setDrop(null)}>
                                  <b>{l.label}</b>
                                  {l.note && <small>{l.note}</small>}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.label} href={item.href} aria-current={isActive(item) ? 'page' : undefined}>{item.label}</Link>
            ),
          )}
        </nav>
        <Link href="/#contact" className="btn header__cta">
          Talk to us <span className="arrow">→</span>
        </Link>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span />
          <span />
          <span />
        </button>
      </div>
      {drop && <div className="drop-scrim" onClick={() => setDrop(null)} aria-hidden />}

      <div className="mobile-menu" aria-hidden={!open}>
        {menu.map((item) =>
          item.columns ? (
            <div key={item.label} className={`m-group${expanded === item.label ? ' is-open' : ''}`}>
              <button className="m-link m-toggle" tabIndex={open ? 0 : -1} aria-expanded={expanded === item.label} onClick={() => setExpanded(expanded === item.label ? null : item.label)}>
                {item.label}
                <i aria-hidden />
              </button>
              <div className="m-sub">
                <Link href={item.href} tabIndex={open && expanded === item.label ? 0 : -1} className="m-sub__all" onClick={() => setOpen(false)}>
                  {item.label} overview →
                </Link>
                {item.columns.map((col, i) => (
                  <div key={col.title ?? i}>
                    {col.title && (col.href ? <Link href={col.href} className="m-sub__head" tabIndex={open && expanded === item.label ? 0 : -1} onClick={() => setOpen(false)}>{col.title}</Link> : <span className="m-sub__head">{col.title}</span>)}
                    {col.links.map((l) => (
                      <Link key={l.href} href={l.href} tabIndex={open && expanded === item.label ? 0 : -1} onClick={() => setOpen(false)}>{l.label}</Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <Link key={item.label} href={item.href} className="m-link" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ),
        )}
        <Link href="/#contact" className="btn" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
          Talk to us <span className="arrow">→</span>
        </Link>
      </div>
    </header>
  )
}
