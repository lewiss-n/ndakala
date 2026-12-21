import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Person } from '@/content/firm'
import type { Article } from '@/lib/articles'
import { imageUrl } from '@/lib/urls'
import type { Job } from '@/lib/jobs'
import type { Training } from '@/lib/trainings'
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

export function InsightCard({ post, i = 0 }: { post: Article; i?: number }) {
  return (
    <Reveal delay={i * 0.08}>
      <Link href={`/insights/${post.slug}`} className="card">
        <div className="card__media">
          {post.cover ? <Img src={imageUrl(post.cover, 'sm')} alt="" sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw" /> : <div className="card__placeholder" aria-hidden />}
        </div>
        <div className="card__meta">
          <span className="tag">{INSIGHT_LABELS[post.category] ?? post.category}</span>
          <span>{fmtDate(post.published_at, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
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
        {dayNum(t.starts_at)}
        <small>{monthShort(t.starts_at)}</small>
      </div>
      <div>
        <span className="tag">{t.kind}</span>
        <h3 className="h3" style={{ marginTop: 6 }}>{t.title}</h3>
        {t.summary && <p>{t.summary}</p>}
        <div className="pills">
          <span className="pill">{t.format}</span>
          {t.venue && <span className="pill">{t.venue}</span>}
          <span className="pill">{fmtTime(t.starts_at)}</span>
          <span className="pill">{kes(t.fee)}</span>
          {t.cpd_points ? <span className="pill">{t.cpd_points} CPD points</span> : null}
        </div>
      </div>
      <span className="link">Details →</span>
    </Link>
  )
}

export function VacancyRow({ v }: { v: Job }) {
  return (
    <Link href={`/careers/${v.slug}`} className="row-item">
      <div className="row-item__date">
        {dayNum(v.closes_on)}
        <small>Closes {monthShort(v.closes_on)}</small>
      </div>
      <div>
        {v.department && <span className="tag">{v.department}</span>}
        <h3 className="h3" style={{ marginTop: 6 }}>{v.title}</h3>
        {v.summary && <p>{v.summary}</p>}
        <div className="pills">
          <span className="pill">{v.location}</span>
          <span className="pill">{v.job_type}</span>
        </div>
      </div>
      <span className="link">View role →</span>
    </Link>
  )
}

export function PersonCard({ p, i = 0, tag, compact = false }: { p: Person; i?: number; tag?: string; compact?: boolean }) {
  const lead = p.metrics?.find((m) => /\d/.test(m.value))
  const inner = (
    <>
      <div className="person__photo">
        <Img src={p.photo} alt={p.name} sizes="(min-width: 1000px) 25vw, 50vw" width={900} height={1125} />
        {lead && !compact && (
          <span className="person__metric">
            <b>{lead.value}</b>
            <span>{lead.label}</span>
          </span>
        )}
      </div>
      <h3 className="h3">{fullName(p)}</h3>
      <p>{p.role}</p>
      {p.specialism && !compact && <p className="person__spec">{p.specialism}</p>}
      {p.credentials && <small>{p.credentials}</small>}
      {tag && <span className="person__tag">{tag}</span>}
      {p.bio && !compact && <span className="person__more">View profile <span aria-hidden>→</span></span>}
    </>
  )
  return (
    <Reveal delay={(i % 4) * 0.06}>
      {p.bio ? (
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
