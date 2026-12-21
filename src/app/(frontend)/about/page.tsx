import type { Metadata } from 'next'
import Link from 'next/link'
import { CTA, PageHero, PersonCard } from '@/components/site/Blocks'
import { Counter } from '@/components/site/Counter'
import { Icon, serviceIcon } from '@/components/site/Icons'
import { Img } from '@/components/site/Img'
import { Reveal } from '@/components/site/Reveal'
import { ForumCards, LogoGrid, Testimonials } from '@/components/site/Sections'
import { forums as forumText, logos, people, sectors, services, site, testimonials } from '@/content/firm'
import { practiceAreas, practiceFor } from '@/content/practice'
import { galleryPhotos } from '@/lib/inbox'

export const metadata: Metadata = {
  title: 'About the firm',
  description: 'Who Ndakala Advisory is: our story, vision and values, how we are organised, our Praxity membership, how we protect quality, and the professional bodies we work with.',
}

// Who leads each sector team (by the sector's order in firm.ts)
const SECTOR_LEADS: Record<number, string[]> = {
  1: ['domminick-nzuki', 'wilberforce-amugune'],
  2: ['emmanuel-kyalo'],
  3: ['moses-njagi', 'abraham-kiptum'],
  4: ['abraham-kiptum', 'alfred-indeche'],
}

export default async function AboutPage() {
  const about = site.about
  const firm = site.firm
  const subCount = practiceAreas.reduce((n, a) => n + a.subs.length, 0)
  const leaders = people.filter((p) => p.group === 'board' || p.group === 'partners')
  const partnerLogos = logos.filter((l) => l.kind === 'partner')
  const photos = await galleryPhotos()
  const forums = forumText.map((f) => ({ ...f, photos: photos.get(f.name) || [] }))
  const person = (slug: string) => people.find((p) => p.slug === slug)

  return (
    <>
      <PageHero eyebrow="About the firm" title={firm.headline} lead={firm.lead} />

      {/* Our story, first */}
      <section className="section" id="story" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="story-intro">
            <Reveal>
              <span className="eyebrow">Our story</span>
              <h2 className="h2" style={{ marginTop: 18 }}>{about.headline}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ margin: 0 }}>{about.intro}</p>
            </Reveal>
          </div>
          <ol className="story">
            {firm.story.map((c, i) => (
              <Reveal as="li" key={c.title} className="story__item" delay={0.05}>
                <span className="story__n" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <span className="story__kicker">{c.kicker}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Praxity, prominently */}
      <section className="section--tight">
        <div className="wrap">
          <Reveal>
            <Link href="/about/praxity" className="praxity-strip">
              <span className="praxity-strip__logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={site.praxity.logo} alt="Praxity Global Alliance" width={505} height={111} />
              </span>
              <span className="praxity-strip__text">
                <b>An independent member firm of Praxity Global Alliance</b>
                <span>Trusted partner firms in 110+ countries for clients who do business across borders.</span>
              </span>
              <span className="praxity-strip__go">What it means for you <span aria-hidden>→</span></span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* At a glance */}
      <section className="section--tight">
        <div className="wrap">
          <div className="metrics metrics--six" aria-label="Ndakala at a glance">
            {firm.glance.map((g, i) => (
              <Reveal key={g.label} delay={(i % 3) * 0.07} className="metric">
                <b><Counter value={g.value === 'auto' ? String(subCount) : g.value} /></b>
                <span>{g.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="section">
        <div className="wrap about">
          <Reveal className="about__side">
            <div className="about__card">
              <span className="eyebrow">Our vision</span>
              <p>{about.vision}</p>
            </div>
            <div className="about__card">
              <span className="eyebrow">Our mission</span>
              <p>{about.mission}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="about__img">
              <Img src="/images/nairobi.webp" alt="Nairobi skyline at sunset" sizes="(min-width: 900px) 40vw, 100vw" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section section--ink on-dark" id="values">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">What we stand for</span>
              <h2 className="h2">Our values: <em>D.I.C.E.E.</em></h2>
            </Reveal>
          </div>
          <div className="values">
            {about.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07} className="value">
                <b>{v.title.charAt(0)}</b>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we're organised */}
      <section className="section" id="organised">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">How we are organised</span>
              <h2 className="h2">Four service lines. <em>Four sector teams.</em></h2>
              <p className="lead">{firm.organised}</p>
            </Reveal>
          </div>
          <div className="org">
            <div>
              <h3 className="org__title">Service lines</h3>
              {services.map((s, i) => {
                const area = practiceFor(s.slug)
                return (
                  <Reveal key={s.slug} delay={i * 0.06}>
                    <Link href={`/services/${s.slug}`} className="org__row">
                      <span className="svc__icon" aria-hidden><Icon name={serviceIcon(s.title)} /></span>
                      <span>
                        <b>{s.title}</b>
                        <small>{area?.subs.map((x) => x.title).join(' · ')}</small>
                      </span>
                      <i aria-hidden>→</i>
                    </Link>
                  </Reveal>
                )
              })}
            </div>
            <div>
              <h3 className="org__title">Sector teams</h3>
              {sectors.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.06} className="org__row org__row--static">
                  <span className="org__num">{i + 1}</span>
                  <span>
                    <b>{s.title}</b>
                    <small>{s.summary}</small>
                    {SECTOR_LEADS[s.order] && (
                      <small className="org__leads">
                        Led by{' '}
                        {SECTOR_LEADS[s.order].map((slug, j) => {
                          const p = person(slug)
                          return p ? (
                            <span key={slug}>{j > 0 && ' and '}<Link href={`/people/${slug}`}>{p.name}</Link></span>
                          ) : null
                        })}
                      </small>
                    )}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section section--tint">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Leadership</span>
              <h2 className="h2">Partners and <em>Advisory Board.</em></h2>
            </Reveal>
            <Reveal delay={0.1}><Link href="/people" className="link">Meet all our people →</Link></Reveal>
          </div>
          <div className="people people--lg">
            {leaders.map((p, i) => <PersonCard p={p} key={p.slug} i={i} />)}
          </div>
        </div>
      </section>

      {/* Praxity */}
      <section className="section section--ink on-dark band" id="praxity">
        <div className="band__bars" aria-hidden><i /><i /></div>
        <div className="wrap band__grid">
          <Reveal>
            <span className="eyebrow">Global reach</span>
            <h2 className="h2" style={{ marginTop: 18 }}>{site.praxity.title}</h2>
            <span className="praxity-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.praxity.logo} alt="Praxity: a member of the Praxity Global Alliance" width={505} height={111} />
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ margin: 0 }}>{site.praxity.text}</p>
            <blockquote className="pullquote">
              <p>“{firm.praxityQuote.text}.”</p>
              <cite>{firm.praxityQuote.by}</cite>
            </blockquote>
            <Link href="/about/praxity" className="btn btn--light" style={{ marginTop: 28 }}>
              About our Praxity membership <span className="arrow">→</span>
            </Link>
          </Reveal>
        </div>
        <div className="wrap" style={{ marginTop: 56, position: 'relative' }}>
          <div className="pillars pillars--dark">
            {firm.praxityPoints.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07} className="pillar">
                <b>0{i + 1}</b>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="stats stats--six" delay={0.1}>
            {site.praxity.stats.map((s) => (
              <div className="stat" key={s.label}>
                <b><Counter value={s.value} /></b>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Quality */}
      <section className="section" id="quality">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Quality & independence</span>
              <h2 className="h2">How we protect <em>the quality of our work.</em></h2>
            </Reveal>
          </div>
          <div className="pillars">
            {firm.quality.map((q, i) => (
              <Reveal key={q.title} delay={i * 0.06} className="pillar">
                <b>0{i + 1}</b>
                <h3>{q.title}</h3>
                <p>{q.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Memberships */}
      {partnerLogos.length > 0 && (
        <section className="section section--tint" id="memberships">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Partnerships & memberships</span>
                <h2 className="h2">The institutions <em>we work with.</em></h2>
                <p className="lead">Professional bodies our people belong to, regulators whose rules we audit and advise against, and technology partners.</p>
              </Reveal>
            </div>
            <LogoGrid logos={partnerLogos} />
          </div>
        </section>
      )}

      {/* Forums */}
      {forums.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Thought leadership</span>
                <h2 className="h2">Forums where <em>the profession meets.</em></h2>
              </Reveal>
              <Reveal delay={0.1}><Link href="/trainings" className="link">Trainings & events →</Link></Reveal>
            </div>
            <ForumCards forums={forums} />
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="section section--ink on-dark">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Client voices</span>
                <h2 className="h2">In our clients’ <em>words.</em></h2>
              </Reveal>
            </div>
            <Testimonials items={testimonials} />
          </div>
        </section>
      )}

      <div style={{ height: 'clamp(48px,7vw,96px)' }} />
      <CTA />
    </>
  )
}
