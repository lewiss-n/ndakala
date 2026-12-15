import Link from 'next/link'
import type { Logo, Person } from '@/content/firm'
import { imageUrl } from '@/lib/urls'
import { Img } from './Img'
import { Reveal } from './Reveal'

/** Client logos drifting across the page. Pauses on hover; a still grid when motion is reduced. */
export function LogoMarquee({ logos, label }: { logos: Logo[]; label: string }) {
  if (!logos.length) return null
  const half = Math.ceil(logos.length / 2)
  const rows = logos.length > 16 ? [logos.slice(0, half), logos.slice(half)] : [logos]
  return (
    <section className="marquee" aria-label={label}>
      <div className="wrap marquee__head">
        <span className="trust__label">{label}</span>
      </div>
      {rows.map((row, r) => (
        <div className={`marquee__row${r % 2 ? ' marquee__row--rev' : ''}`} key={r}>
          <div className="marquee__track" style={{ ['--n' as string]: row.length }}>
            {[...row, ...row].map((l, i) => (
              <span className="marquee__item" key={`${l.slug}-${i}`} aria-hidden={i >= row.length}>
                <Img src={l.src} alt={l.name} sizes="180px" width={360} height={160} />
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

export function LogoGrid({ logos }: { logos: Logo[] }) {
  return (
    <ul className="logo-grid">
      {logos.map((l, i) => (
        <Reveal as="li" key={l.slug} delay={(i % 6) * 0.04} className="logo-grid__item">
          <Img src={l.src} alt="" sizes="200px" width={360} height={160} />
          <span>{l.name}</span>
        </Reveal>
      ))}
    </ul>
  )
}

export function Steps({ steps }: { steps: { id?: string | null; title: string; text: string }[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <Reveal as="li" className="step" key={s.id ?? i} delay={i * 0.08}>
          <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="h3">{s.title}</h3>
          <p>{s.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}

export function Faqs({ items }: { items: { id?: string | null; question: string; answer: string }[] }) {
  return (
    <div className="faqs">
      {items.map((f, i) => (
        <details className="faq" key={f.id ?? i} open={i === 0}>
          <summary>
            <span>{f.question}</span>
            <i aria-hidden />
          </summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function Testimonials({ items }: { items: { id?: string | null; quote: string; name?: string | null; organisation?: string | null }[] }) {
  return (
    <div className="quotes">
      {items.map((t, i) => (
        <Reveal as="figure" className="quote" key={t.id ?? i} delay={i * 0.08}>
          <span className="quote__mark" aria-hidden>“</span>
          <blockquote>{t.quote}</blockquote>
          {(t.name || t.organisation) && (
            <figcaption>
              {t.name && <b>{t.name}</b>}
              {t.organisation}
            </figcaption>
          )}
        </Reveal>
      ))}
    </div>
  )
}

/** A row of small portraits linking to the People page. */
export function FaceGrid({ people }: { people: Person[] }) {
  return (
    <ul className="faces">
      {people.map((p, i) => (
        <Reveal as="li" key={p.slug} delay={(i % 8) * 0.04}>
          <Link href={p.bio ? `/people/${p.slug}` : '/#people'} className="face">
            <span className="face__photo">
              <Img src={p.photo} alt={p.name} sizes="120px" width={300} height={375} />
            </span>
            <b>{p.name}</b>
            <span>{p.role}</span>
          </Link>
        </Reveal>
      ))}
    </ul>
  )
}

type Forum = { name: string; summary?: string; photos: string[] }

export function ForumCards({ forums, full = false }: { forums: Forum[]; full?: boolean }) {
  return (
    <div className="forums">
      {forums.map((f, i) => (
        <Reveal className="forum" key={f.name} delay={i * 0.08}>
          {f.photos.length > 0 && (
            <div className={`mosaic${full ? ' mosaic--full' : ''}`}>
              {(full ? f.photos : f.photos.slice(0, 3)).map((p) => (
                <span className="mosaic__cell" key={p}>
                  <Img src={imageUrl(p, 'sm')} alt={`${f.name} at Ndakala Advisory`} sizes="(min-width: 900px) 25vw, 50vw" />
                </span>
              ))}
            </div>
          )}
          <h3 className="h3">{f.name}</h3>
          {f.summary && <p>{f.summary}</p>}
        </Reveal>
      ))}
    </div>
  )
}
