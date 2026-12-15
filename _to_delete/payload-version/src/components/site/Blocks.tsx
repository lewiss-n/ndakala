import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Insight, Person, Training, Vacancy } from '@/payload-types'
import { dayNum, fmtDate, fmtTime, fullName, kes, monthShort } from '@/lib/format'
import { INSIGHT_LABELS } from '@/lib/labels'
import { Img } from './Img'
import { Reveal } from './Reveal'

export function PageHero({ eyebrow, title, lead, crumbs }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; crumbs?: { href: string; label: string }[] }) {
  return (
    <section className="page-hero">
      <div className="page-hero__bar" aria-hidden />
      <div className="wrap">
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={c.href}>
                {i > 0 && <span aria-hidden>/ </span>}
                <Link href={c.href}>{c.label}</Link>
              </span>
            ))}
          </nav>
        )}
        {eyebrow && !crumbs && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  )
}

export function InsightCard({ post, i = 0 }: { post: Insight; i?: number }) {
  return (
    <Reveal delay={i * 0.08}>
      <Link href={`/insights/${post.slug}`} className="card">
        <div className="card__media">
          {post.coverImage && typeof post.coverImage === 'object' ? (
            <Img media={post.coverImage} sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw" />
          ) : (
            <div className="card__placeholder" aria-hidden />
          )}
        </div>
        <div className="card__meta">
          <span className="tag">{INSIGHT_LABELS[post.category] ?? post.category}</span>
          <span>{fmtDate(post.publishedAt || post.createdAt, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </div>
        <h3 className="h3">{post.title}</h3>
        <p>{post.excerpt}</p>
      </Link>
    </Reveal>
  )
}

export function TrainingRow({ t }: { t: Training }) {
  return (
    <Link href={`/trainings/${t.slug}`} className="row-item">
      <div className="row-item__date">
        {dayNum(t.startDate)}
        <small>{monthShort(t.startDate)}</small>
      </div>
      <div>
        <span className="tag">{t.category}</span>
        <h3 className="h3" style={{ marginTop: 6 }}>{t.title}</h3>
        <p>{t.summary}</p>
        <div className="pills">
          <span className="pill">{t.format}</span>
          {t.venue && <span className="pill">{t.venue}</span>}
          <span className="pill">{fmtTime(t.startDate)}</span>
          <span className="pill">{kes(t.fee)}</span>
          {t.cpdPoints ? <span className="pill">{t.cpdPoints} CPD points</span> : null}
        </div>
      </div>
      <span className="link">Details →</span>
    </Link>
  )
}

export function VacancyRow({ v }: { v: Vacancy }) {
  return (
    <Link href={`/careers/${v.slug}`} className="row-item">
      <div className="row-item__date">
        {dayNum(v.closingDate)}
        <small>Closes {monthShort(v.closingDate)}</small>
      </div>
      <div>
        {v.department && <span className="tag">{v.department}</span>}
        <h3 className="h3" style={{ marginTop: 6 }}>{v.title}</h3>
        <p>{v.summary}</p>
        <div className="pills">
          <span className="pill">{v.location}</span>
          <span className="pill">{v.type}</span>
        </div>
      </div>
      <span className="link">View role →</span>
    </Link>
  )
}

export function PersonCard({ p, i = 0, showBio = false }: { p: Person; i?: number; showBio?: boolean }) {
  const inner = (
    <>
      <div className="person__photo">
        <Img media={p.photo} sizes="(min-width: 1000px) 25vw, 50vw" fallbackAlt={p.name} />
      </div>
      <h3 className="h3">{fullName(p)}</h3>
      <p>{p.role}</p>
      {p.credentials && <small>{p.credentials}</small>}
    </>
  )
  return (
    <Reveal delay={(i % 4) * 0.06}>
      {showBio && p.bio ? (
        <Link href={`/people/${p.slug}`} className="person">{inner}</Link>
      ) : (
        <div className="person">{inner}</div>
      )}
    </Reveal>
  )
}

export function CTA({ title = 'Let’s talk about what’s next for your organisation.', href = '/#contact', label = 'Start a conversation' }: { title?: string; href?: string; label?: string }) {
  return (
    <section className="section--tight" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="cta">
          <h2 className="h2">{title}</h2>
          <Link href={href} className="btn btn--light">
            {label} <span className="arrow">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

export function Empty({ title, text, href, label }: { title: string; text: string; href?: string; label?: string }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{text}</p>
      {href && label && <Link href={href} className="btn btn--ghost">{label}</Link>}
    </div>
  )
}
