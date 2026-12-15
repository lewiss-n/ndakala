import Link from 'next/link'
import { InsightCard, PersonCard, TrainingRow } from '@/components/site/Blocks'
import { ContactForm } from '@/components/site/Forms'
import { Img } from '@/components/site/Img'
import { Reveal } from '@/components/site/Reveal'
import { RichText } from '@/components/site/RichText'
import { FaceGrid, Faqs, ForumCards, LogoGrid, LogoMarquee, Steps, Testimonials } from '@/components/site/Sections'
import { getAbout, getHomepage, getInsights, getLogos, getPeople, getSectors, getServices, getSettings, getTrainings, isUpcoming } from '@/lib/cms'
import { fmtDate } from '@/lib/format'
import { INSIGHT_LABELS } from '@/lib/labels'

/**
 * The homepage is the firm's main page. About, services, sectors, people and contact
 * all live here as sections (/#about, /#services, /#sectors, /#people, /#contact).
 */
export default async function Home({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const [{ service }, home, about, services, sectors, insights, trainings, people, settings, logos] = await Promise.all([
    searchParams,
    getHomepage(),
    getAbout(),
    getServices(),
    getSectors(),
    getInsights(9),
    getTrainings(),
    getPeople(),
    getSettings(),
    getLogos(),
  ])

  const featured = [...insights.filter((i) => i.featured), ...insights.filter((i) => !i.featured)].slice(0, 3)
  const moreInsights = insights.filter((i) => !featured.some((f) => f.id === i.id)).slice(0, 4)
  const upcoming = trainings.filter(isUpcoming).slice(0, 3)
  const leaders = [...people.filter((p) => p.group === 'partners'), ...people.filter((p) => p.group === 'board')]
  const team = people.filter((p) => p.group === 'technical' || p.group === 'people')
  const clientLogos = logos.filter((l) => l.kind === 'client')
  const partnerLogos = logos.filter((l) => l.kind === 'partner')
  const forums = (settings.forums || []).filter((f) => f.photos?.length || f.summary)
  const offices = settings.offices || []

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="wrap">
          <div className="hero__grid">
            <div>
              <Reveal>
                <span className="eyebrow">{home.eyebrow}</span>
              </Reveal>
              <Reveal delay={0.08}>
                <h1>
                  {home.headline}
                  {home.headlineAccent && <em>{home.headlineAccent}</em>}
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="lead">{home.intro}</p>
              </Reveal>
              <Reveal delay={0.24} className="hero__actions">
                <Link href="/#contact" className="btn">
                  Book a consultation <span className="arrow">→</span>
                </Link>
                <Link href="/#services" className="btn btn--ghost">
                  Explore our services
                </Link>
              </Reveal>
            </div>
            <div className="hero__art" aria-hidden={!home.heroImage}>
              <div className="mark-art">
                {home.heroImage && <Img media={home.heroImage} priority sizes="(min-width: 900px) 40vw, 90vw" />}
                <span className="mark-art__bar mark-art__bar--ghost2" />
                <span className="mark-art__bar" />
                <span className="mark-art__bar mark-art__bar--ghost" />
              </div>
              <div className="hero__badge">
                <b>Praxity Global Alliance</b>
                Independent member firm, with reach in 120+ countries.
              </div>
            </div>
          </div>

          {home.stats && home.stats.length > 0 && (
            <Reveal className="stats" delay={0.1}>
              {home.stats.map((s) => (
                <div className="stat" key={s.id}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </Reveal>
          )}
        </div>
      </section>

      {/* ---------- Clients ---------- */}
      {clientLogos.length > 0 && <LogoMarquee logos={clientLogos} label="Trusted by more than 300 organisations, including" />}

      {/* ---------- About ---------- */}
      <section className="section" id="about">
        <div className="wrap">
          <div className="about">
            <Reveal>
              <span className="eyebrow">About us</span>
              <h2 className="h2" style={{ marginTop: 18 }}>{about.headline}</h2>
              <p className="lead">{about.intro}</p>
              {about.story && (
                <div className="about__story">
                  <RichText data={about.story} />
                </div>
              )}
            </Reveal>
            <Reveal delay={0.1} className="about__side">
              {about.image && typeof about.image === 'object' && (
                <div className="about__img">
                  <Img media={about.image} sizes="(min-width: 900px) 40vw, 100vw" />
                </div>
              )}
              {about.vision && (
                <div className="about__card">
                  <span className="eyebrow">Our vision</span>
                  <p>{about.vision}</p>
                </div>
              )}
              {about.mission && (
                <div className="about__card">
                  <span className="eyebrow">Our mission</span>
                  <p>{about.mission}</p>
                </div>
              )}
            </Reveal>
          </div>
          {about.values && about.values.length > 0 && (
            <Reveal className="values-row">
              <span className="trust__label">Our values</span>
              <ul>
                {about.values.map((v) => (
                  <li key={v.id}>
                    <b>{v.title.charAt(0)}</b>
                    <span>
                      <strong>{v.title}</strong>
                      {v.text}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section section--tint" id="services">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">What we do</span>
              <h2 className="h2">
                Expert advice across <em>audit, tax and advisory.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal className="services">
            {services.map((s, i) => (
              <Link href={`/services/${s.slug}`} className="svc" key={s.id}>
                <span className="svc__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="svc__go" aria-hidden>→</span>
                <h3 className="h3">{s.title}</h3>
                <p>{s.summary}</p>
                {s.offerings && s.offerings.length > 0 && (
                  <ul>
                    {s.offerings.map((o) => (
                      <li key={o.id}>{o.name}</li>
                    ))}
                  </ul>
                )}
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- How we work ---------- */}
      {home.approach && home.approach.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">How we work</span>
                <h2 className="h2">{home.approachTitle}</h2>
              </Reveal>
            </div>
            <Steps steps={home.approach} />
          </div>
        </section>
      )}

      {/* ---------- Praxity ---------- */}
      <section className="section section--ink on-dark band">
        <div className="band__bars" aria-hidden>
          <i />
          <i />
        </div>
        <div className="wrap band__grid">
          <Reveal>
            <span className="eyebrow">Global reach</span>
            <h2 className="h2" style={{ marginTop: 18 }}>{home.praxityTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ margin: 0 }}>{home.praxityText}</p>
          </Reveal>
        </div>
        {home.praxityStats && home.praxityStats.length > 0 && (
          <div className="wrap" style={{ marginTop: 56, position: 'relative' }}>
            <Reveal className="stats" delay={0.1}>
              {home.praxityStats.map((s) => (
                <div className="stat" key={s.id}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </Reveal>
          </div>
        )}
      </section>

      {/* ---------- Why us ---------- */}
      {home.reasons && home.reasons.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Why Ndakala</span>
                <h2 className="h2">{home.whyTitle}</h2>
              </Reveal>
            </div>
            <div className="reasons">
              {home.reasons.map((r, i) => (
                <Reveal className="reason" key={r.id} delay={i * 0.07}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <h3 className="h3">{r.title}</h3>
                  <p>{r.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Sectors ---------- */}
      {sectors.length > 0 && (
        <section className="section section--tint" id="sectors">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Who we serve</span>
                <h2 className="h2">
                  Specialists in the sectors <em>that shape the region.</em>
                </h2>
                <p className="lead">Every sector has its own regulators, reporting rules and risks. Our teams specialise so our advice reflects how your industry really works.</p>
              </Reveal>
            </div>
            <div className="sectors">
              {sectors.map((s, i) => (
                <Reveal className="sector" key={s.id} delay={i * 0.07}>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.summary}</p>
                  <ul>
                    {(s.clients || []).map((c) => (
                      <li key={c.id}>{c.name}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- People ---------- */}
      {people.length > 0 && (
        <section className="section" id="people">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Our people</span>
                <h2 className="h2">
                  Experienced partners, <em>a team that knows you.</em>
                </h2>
                <p className="lead">More than 60 professionals across audit, tax, advisory, HR and IT, guided by an advisory board of seasoned business leaders.</p>
              </Reveal>
            </div>
            {leaders.length > 0 && (
              <div className="people people--lg">
                {leaders.map((p, i) => (
                  <PersonCard p={p} key={p.id} i={i} showBio />
                ))}
              </div>
            )}
            {team.length > 0 && <FaceGrid people={team} />}
          </div>
        </section>
      )}

      {/* ---------- Testimonials ---------- */}
      {home.testimonials && home.testimonials.length > 0 && (
        <section className="section section--ink on-dark">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Client voices</span>
                <h2 className="h2">
                  More than an <em>ordinary audit firm.</em>
                </h2>
              </Reveal>
            </div>
            <Testimonials items={home.testimonials} />
          </div>
        </section>
      )}

      {/* ---------- Insights ---------- */}
      {featured.length > 0 && (
        <section className="section" id="insights">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Insights</span>
                <h2 className="h2">
                  The latest from <em>our experts.</em>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <Link href="/insights" className="link">All insights →</Link>
              </Reveal>
            </div>
            <div className="cards">
              {featured.map((p, i) => (
                <InsightCard post={p} key={p.id} i={i} />
              ))}
            </div>
            {moreInsights.length > 0 && (
              <Reveal as="ul" className="headlines">
                {moreInsights.map((p) => (
                  <li key={p.id}>
                    <Link href={`/insights/${p.slug}`}>
                      <span className="tag">{INSIGHT_LABELS[p.category] ?? p.category}</span>
                      <b>{p.title}</b>
                      <time>{fmtDate(p.publishedAt || p.createdAt, { day: 'numeric', month: 'short', year: 'numeric' })}</time>
                    </Link>
                  </li>
                ))}
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* ---------- Trainings & forums ---------- */}
      {(upcoming.length > 0 || forums.length > 0) && (
        <section className="section section--tint" id="events">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Trainings & events</span>
                <h2 className="h2">
                  Where finance leaders <em>meet and learn.</em>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <Link href="/trainings" className="link">All trainings & events →</Link>
              </Reveal>
            </div>
            {upcoming.length > 0 && (
              <div style={{ marginBottom: forums.length ? 'clamp(40px,5vw,64px)' : 0 }}>
                <Reveal className="rows">
                  {upcoming.map((t) => (
                    <TrainingRow t={t} key={t.id} />
                  ))}
                </Reveal>
              </div>
            )}
            {forums.length > 0 && <ForumCards forums={forums} />}
          </div>
        </section>
      )}

      {/* ---------- Partnerships ---------- */}
      {partnerLogos.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Partnerships & memberships</span>
                <h2 className="h2">
                  Working alongside <em>regulators and professional bodies.</em>
                </h2>
              </Reveal>
            </div>
            <LogoGrid logos={partnerLogos} />
          </div>
        </section>
      )}

      {/* ---------- Questions ---------- */}
      {home.faqs && home.faqs.length > 0 && (
        <section className="section section--tint" id="questions">
          <div className="wrap faq-wrap">
            <Reveal>
              <span className="eyebrow">Questions</span>
              <h2 className="h2" style={{ marginTop: 18 }}>
                Frequently <em>asked.</em>
              </h2>
              <p className="lead">Can’t find what you’re looking for? Send us a message below.</p>
            </Reveal>
            <Faqs items={home.faqs} />
          </div>
        </section>
      )}

      {/* ---------- Contact ---------- */}
      <section className="section" id="contact">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Contact</span>
              <h2 className="h2">
                Let’s talk about <em>your organisation.</em>
              </h2>
              <p className="lead">Tell us what you need and the right partner will get back to you within one working day.</p>
            </Reveal>
          </div>
          <div className="contact">
            <Reveal className="form-card">
              <ContactForm services={services.map((s) => s.title)} defaultService={service} />
            </Reveal>
            <div className="offices">
              {offices.map((o) => (
                <div className="office" key={o.id}>
                  <span className="eyebrow">{o.country}</span>
                  <h3 className="h3" style={{ marginTop: 10 }}>{o.city} office</h3>
                  <p style={{ whiteSpace: 'pre-line' }}>{o.address}</p>
                  <p>
                    {o.phone && (
                      <>
                        <a href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a>
                        <br />
                      </>
                    )}
                    {o.email && <a href={`mailto:${o.email}`}>{o.email}</a>}
                  </p>
                  {o.mapLink && (
                    <p>
                      <a className="link" href={o.mapLink} target="_blank" rel="noreferrer">Get directions →</a>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
