'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Counts a figure such as "300+", "89,000+" or "110+" up from zero when it scrolls into view.
 * Anything that isn't a number ("C-suite", "CPA") is shown as it is.
 */
export function Counter({ value, duration = 1400 }: { value: string; duration?: number }) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/)
  const target = m ? Number(m[2].replace(/,/g, '')) : NaN
  const [shown, setShown] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !m || !Number.isFinite(target) || target < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const fmt = (n: number) => `${m[1]}${m[2].includes(',') ? n.toLocaleString('en-US') : n}${m[3]}`
    setShown(fmt(0))
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration)
          const eased = 1 - Math.pow(1 - p, 3)
          setShown(fmt(Math.round(target * eased)))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return (
    <span ref={ref}>
      <span className="visually-hidden">{value}</span>
      <span aria-hidden>{shown}</span>
    </span>
  )
}
