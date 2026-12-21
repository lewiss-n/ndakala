'use client'
import { useState, type ReactNode } from 'react'
import Link from 'next/link'

/** Insights on the homepage, with a tab for each topic. Cards are rendered on the server and passed in. */
export function LatestInsights({ tabs }: { tabs: { key: string; label: string; href: string; cards: ReactNode[] }[] }) {
  const usable = tabs.filter((t) => t.cards.length)
  const [active, setActive] = useState(usable[0]?.key)
  const tab = usable.find((t) => t.key === active) ?? usable[0]
  if (!tab) return null
  return (
    <>
      <div className="li-tabs" role="tablist" aria-label="Insight topics">
        {usable.map((t) => (
          <button key={t.key} role="tab" aria-selected={t.key === tab.key} className="li-tab" onClick={() => setActive(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="cards li-cards" key={tab.key} role="tabpanel">{tab.cards}</div>
      <p style={{ marginTop: 28 }}>
        <Link href={tab.href} className="link">More {tab.key === 'all' ? 'insights' : tab.label.toLowerCase()} →</Link>
      </p>
    </>
  )
}
