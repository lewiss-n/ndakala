'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'

export type Slide = { href: string; kicker: string; title: string; excerpt: string; meta: string; cover?: string; cta?: string }

const DURATION = 8000

/** The homepage highlights: the latest insights as a slideshow, in the style of the large advisory firms. */
export function Highlights({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const touch = useRef<number | null>(null)
  const n = slides.length

  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n])

  useEffect(() => setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches), [])
  useEffect(() => {
    if (paused || reduced || n < 2) return
    const t = setTimeout(() => go(i + 1), DURATION)
    return () => clearTimeout(t)
  }, [i, paused, reduced, n, go])

  if (!n) return null

  return (
    <section
      className={`hl${paused ? ' is-paused' : ''}`}
      aria-roledescription="carousel"
      aria-label="Latest highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1))
        touch.current = null
      }}
    >
      <div className="hl__bars" aria-hidden><i /><i /><i /></div>
      <div className="wrap hl__stage">
        {slides.map((s, k) => (
          <article
            key={s.href}
            className={`hl__slide${k === i ? ' is-active' : ''}`}
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${n}`}
            aria-hidden={k !== i}
          >
            <div className="hl__text">
              <span className="hl__kicker"><i aria-hidden /> {s.kicker}</span>
              {k === 0 ? <h1 className="hl__title">{s.title}</h1> : <h2 className="hl__title">{s.title}</h2>}
              <p className="hl__excerpt">{s.excerpt}</p>
              <p className="hl__meta">{s.meta}</p>
              <Link href={s.href} className="btn btn--light" tabIndex={k === i ? 0 : -1}>
                {s.cta ?? 'Read the article'} <span className="arrow">→</span>
              </Link>
            </div>
            <Link href={s.href} className="hl__media" tabIndex={-1} aria-hidden>
              {s.cover ? <Image src={s.cover} alt="" width={1600} height={1000} priority={k === 0} sizes="(min-width: 900px) 50vw, 100vw" /> : <span className="hl__art" />}
            </Link>
          </article>
        ))}
      </div>
      {n > 1 && (
        <div className="wrap hl__nav">
          <div className="hl__tabs" role="tablist" aria-label="Choose a highlight" style={{ ['--n' as string]: n }}>
            {slides.map((s, k) => (
              <button key={s.href} role="tab" aria-selected={k === i} className={`hl__tab${k === i ? ' is-active' : ''}`} onClick={() => go(k)}>
                <span className="hl__progress" style={{ animationDuration: `${DURATION}ms` }} aria-hidden />
                <small>{s.kicker}</small>
                <b>{s.title}</b>
              </button>
            ))}
          </div>
          <div className="hl__arrows">
            <button onClick={() => go(i - 1)} aria-label="Previous highlight">←</button>
            <button onClick={() => go(i + 1)} aria-label="Next highlight">→</button>
          </div>
        </div>
      )}
    </section>
  )
}
