'use client'
import { useEffect, useState } from 'react'

/** A sticky “On this page” menu that highlights the section being read. */
export function ScrollSpy({ items, label = 'On this page' }: { items: { id: string; label: string }[]; label?: string }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.3
      let current = items[0]?.id
      for (const { id } of items) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [items])

  return (
    <nav className="spy" aria-label={label}>
      <span className="spy__label">{label}</span>
      <ol>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={active === it.id ? 'true' : undefined}>{it.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
