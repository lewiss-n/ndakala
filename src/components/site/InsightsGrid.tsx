'use client'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useMemo, useTransition, type ReactNode } from 'react'
import { INSIGHT_CATEGORIES } from '@/lib/labels'

/** Category filter that updates the list instantly, without reloading the page. */
export function InsightsFilter({ items }: { items: { category: string; node: ReactNode }[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const [, start] = useTransition()
  const active = params.get('category') || 'all'

  const cats = useMemo(() => INSIGHT_CATEGORIES.filter((c) => items.some((i) => i.category === c.value)), [items])
  const shown = active === 'all' ? items : items.filter((i) => i.category === active)

  const pick = (value: string) =>
    start(() => router.replace(value === 'all' ? pathname : `${pathname}?category=${value}`, { scroll: false }))

  return (
    <>
      {cats.length > 1 && (
        <div className="chips" role="group" aria-label="Filter by topic">
          <button className="chip" aria-pressed={active === 'all'} onClick={() => pick('all')}>All</button>
          {cats.map((c) => (
            <button key={c.value} className="chip" aria-pressed={active === c.value} onClick={() => pick(c.value)}>{c.label}</button>
          ))}
        </div>
      )}
      <div className="cards">{shown.map((i) => i.node)}</div>
    </>
  )
}
