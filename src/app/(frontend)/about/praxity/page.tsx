import type { Metadata } from 'next'
import Link from 'next/link'
import { CTA, PageHero } from '@/components/site/Blocks'
import { Counter } from '@/components/site/Counter'
import { Reveal } from '@/components/site/Reveal'
import { site } from '@/content/firm'

export const metadata: Metadata = {
  title: 'Praxity Global Alliance',
  description: 'Ndakala Advisory is an independent member firm of Praxity Global Alliance. What membership means for clients who do business across borders.',
}

export default function PraxityPage() {
  const px = site.praxity
  const page = site.firm.praxityPage
  return (
    <>
      <PageHero
        crumbs={[{ href: '/about', label: 'About' }]}
        title={<>An independent member of <em>Praxity Global Alliance.</em></>}
        lead={page.lead}
      />

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="praxity-hero">
            <span className="praxity-hero__logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={px.logo} alt="Praxity: a member of the Praxity Global Alliance" width={505} height={111} />
            </span>
            <div className="praxity-hero__stats">
              {px.stats.map((s) => (
                <div key={s.label}>
                  <b><Counter value={s.value} /></b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap about">
          <Reveal>
            <span className="eyebrow">What Praxity is</span>
            <h2 className="h2" style={{ marginTop: 18 }}>Independent firms, <em>working as one.</em></h2>
            <div className="prose prose--lead" style={{ marginTop: 24 }}>
              {page.what.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
              <p>{px.text}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="about__side">
            {page.quotes.map((q) => (
              <blockquote className="quote-card" key={q.by}>
                <p>“{q.text}”</p>
                <cite>{q.by}</cite>
              </blockquote>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--ink on-dark band">
        <div className="band__bars" aria-hidden><i /><i /></div>
        <div className="wrap" style={{ position: 'relative' }}>
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">What it means for you</span>
              <h2 className="h2">Local partners, <em>global reach.</em></h2>
            </Reveal>
          </div>
          <div className="pillars pillars--dark">
            {page.benefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 0.07} className="pillar">
                <b>0{i + 1}</b>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ textAlign: 'center', maxWidth: 760 }}>
          <Reveal>
            <h2 className="h2">Doing business across borders?</h2>
            <p className="lead" style={{ margin: '18px auto 28px' }}>Tell us where you operate, invest or report, and we will bring in the right Praxity partner firm alongside our own team.</p>
            <Link href="/#contact" className="btn">Talk to us <span className="arrow">→</span></Link>
            <p style={{ marginTop: 20 }}><Link href="/about" className="link">← Back to About the firm</Link></p>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  )
}
