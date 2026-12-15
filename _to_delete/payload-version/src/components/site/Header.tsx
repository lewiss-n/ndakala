'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

// Links starting with /# jump to a section of the homepage.
const links = [
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/#sectors', label: 'Sectors' },
  { href: '/#people', label: 'People' },
  { href: '/insights', label: 'Insights' },
  { href: '/trainings', label: 'Trainings' },
  { href: '/careers', label: 'Careers' },
]
const sectionIds = links.filter((l) => l.href.startsWith('/#')).map((l) => l.href.slice(2))

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // On the homepage, highlight the section currently on screen
  const [section, setSection] = useState('')
  useEffect(() => {
    if (pathname !== '/') return setSection('')
    const onScroll = () => {
      const line = window.innerHeight * 0.4
      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= line && r.bottom > line) current = id
      }
      setSection(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const active = (href: string) =>
    href.startsWith('/#') ? pathname === '/' && section === href.slice(2) : pathname === href || pathname.startsWith(`${href}/`)
  const solid = pathname !== '/'

  return (
    <header className={`header${scrolled || open ? ' is-scrolled' : ''}${solid ? ' is-solid' : ''}${open ? ' menu-open' : ''}`}>
      <div className="wrap header__inner">
        <Link href="/" className="header__logo" aria-label="Ndakala Advisory home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.svg" alt="Ndakala Advisory" width={168} height={45} />
        </Link>
        <nav className="nav" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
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
      <div className="mobile-menu" aria-hidden={!open}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="m-link" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/#contact" className="btn" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
          Talk to us <span className="arrow">→</span>
        </Link>
      </div>
    </header>
  )
}
