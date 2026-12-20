import Link from 'next/link'
import { InsightCard, PersonCard, TrainingRow } from '@/components/site/Blocks'
import { ContactForm } from '@/components/site/Forms'
import { Img } from '@/components/site/Img'
import { Reveal } from '@/components/site/Reveal'
import { Icon, reasonIcons, serviceIcon } from '@/components/site/Icons'
import { FaceGrid, Faqs, ForumCards, LogoGrid, LogoMarquee, Steps, Testimonials } from '@/components/site/Sections'
import { approach, faqs, forums as forumText, logos, people, sectors, services, site, testimonials } from '@/content/firm'
import { listArticles } from '@/lib/articles'
import { galleryPhotos } from '@/lib/inbox'
import { isUpcoming, listTrainings } from '@/lib/trainings'
import { fmtDate } from '@/lib/format'
import { INSIGHT_LABELS } from '@/lib/labels'

/**
 * The homepage is the firm's main page. About, services, sectors, people and contact
 * all live here as sections (/#about, /#services, /#sectors, /#people, /#contact).
 */
export default async function Home({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const [{ service }, insights, trainings, photos] = await Promise.all([searchParams, listArticles({ live: true, limit: 7 }), listTrainings({ live: true }), galleryPhotos()])
  const home = site.hero
  const about = site.about

  const featured = insights.slice(0, 3)
  const moreInsights = insights.slice(3, 7)
  const upcoming = trainings.filter(isUpcoming).reverse().slice(0, 3)
  // The external Advisory Board comes first, then the Partners (who also sit on the board).
  const board = people.filter((p) => p.group === 'board')
  const partners = people.filter((p) => p.group === 'partners')
  const team = people.filter((p) => p.group === 'technical' || p.group === 'people')
  const clientLogos = logos.filter((l) => l.kind === 'client')
  const partnerLogos = logos.filter((l) => l.kind === 'partner')
  const forums = forumText.map((f) => ({ ...f, photos: photos.get(f.name) || [] }))
  const offices = site.offices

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
                  <em>{home.accent}</em>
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
            <div className="hero__art">
              <div className="mark-art">
                <Img src="/images/nairobi.webp" alt="" priority sizes="(min-width: 900px) 40vw, 90vw" />
                <span className="mark-art__bar mark-art__bar--ghost2" />
                <span className="mark-art__bar" />
                <span className="mark-art__bar mark-art__bar--ghost" />
              </div>
              <div className="hero__badge">
                <b>Praxity Global Alliance</b>
                Independent member firm, with reach in 110+ countries.
              </div>
            </div>
          </div>

          {site.stats.length > 0 && (
            <Reveal className="stats" delay={0.1}>
              {site.stats.map((s) => (
                <div className="stat" key={s.label}>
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
              <div className="about__story">
                {about.story.map((t) => (
                  <p key={t.slice(0, 20)}>{t}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="about__side">
              <div className="about__img">
                <Img src="/images/nairobi.webp" alt="Nairobi skyline at sunset" sizes="(min-width: 900px) 40vw, 100vw" />
              </div>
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
                  <li key={v.title}>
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
              <Link href={`/services/${s.slug}`} className="svc" key={s.slug}>
                <span className="svc__icon" aria-hidden><Icon name={serviceIcon(s.title)} /></span>
                <span className="svc__go" aria-hidden>→</span>
                <h3 className="h3">{s.title}</h3>
                <p>{s.summary}</p>
                {s.offerings && s.offerings.length > 0 && (
                  <ul>
                    {s.offerings.map(([name]) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                )}
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- How we work ---------- */}
      {approach.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">How we work</span>
                <h2 className="h2">{site.approachTitle}</h2>
              </Reveal>
            </div>
            <Steps steps={approach} />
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
            <h2 className="h2" style={{ marginTop: 18 }}>{site.praxity.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ margin: 0 }}>{site.praxity.text}</p>
            {site.praxity.logo && (
              <span className="praxity-logo">
                <img src={site.praxity.logo} alt="Praxity: a member of the Praxity Global Alliance" width={505} height={111} />
              </span>
            )}
          </Reveal>
        </div>
        {site.praxity.stats.length > 0 && (
          <div className="wrap" style={{ marginTop: 56, position: 'relative' }}>
            <Reveal className="stats stats--six" delay={0.1}>
              {site.praxity.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </Reveal>
          </div>
        )}
      </section>

      {/* ---------- Why us ---------- */}
      {site.reasons.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Why Ndakala</span>
                <h2 className="h2">{site.whyTitle}</h2>
              </Reveal>
            </div>
            <div className="reasons">
              {site.reasons.map((r, i) => (
                <Reveal className="reason" key={r.title} delay={i * 0.07}>
                  <b aria-hidden><Icon name={reasonIcons[i % reasonIcons.length]} /></b>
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
                <Reveal className="sector" key={s.title} delay={i * 0.07}>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.summary}</p>
                  <ul>
                    {s.clients.map((c) => (
                      <li key={c}>{c}</li>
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
            <nav className="people-nav" aria-label="Our people">
              {board.length > 0 && <a href="#advisory-board">Advisory Board</a>}
              {partners.length > 0 && <a href="#partners">Partners</a>}
              {team.length > 0 && <a href="#team">Our team</a>}
            </nav>
            {board.length > 0 && (
              <div className="people-group" id="advisory-board">
                <h3 className="people-group__title">Advisory Board</h3>
                <p className="people-group__note">
                  Our external advisory board brings seasoned business leadership to the firm. Our {partners.length === 3 ? 'three ' : ''}partners are also members of the Advisory Board.
                </p>
                <div className="people people--lg">
                  {board.map((p, i) => (
                    <PersonCard p={p} key={p.slug} i={i} showBio />
                  ))}
                </div>
              </div>
            )}
            {partners.length > 0 && (
              <div className="people-group" id="partners">
                <h3 className="people-group__title">Partners</h3>
                <div className="people people--lg">
                  {partners.map((p, i) => (
                    <PersonCard p={p} key={p.slug} i={i} showBio tag="Advisory Board member" />
                  ))}
                </div>
              </div>
            )}
            {team.length > 0 && (
              <div className="people-group" id="team">
                <h3 className="people-group__title">Our team</h3>
                <FaceGrid people={team} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- Testimonials ---------- */}
      {testimonials.length > 0 && (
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
            <Testimonials items={testimonials} />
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
                      <time>{fmtDate(p.published_at, { day: 'numeric', month: 'short', year: 'numeric' })}</time>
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
      {faqs.length > 0 && (
        <section className="section section--tint" id="questions">
          <div className="wrap faq-wrap">
            <Reveal>
              <span className="eyebrow">Questions</span>
              <h2 className="h2" style={{ marginTop: 18 }}>
                Frequently <em>asked.</em>
              </h2>
              <p className="lead">Can’t find what you’re looking for? Send us a message below.</p>
            </Reveal>
            <Faqs items={faqs} />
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
                <div className="office" key={o.city}>
                  <span className="eyebrow">{o.country}</span>
                  <h3 className="h3" style={{ marginTop: 10 }}>{o.city} office</h3>
                  <p className="office__line" style={{ whiteSpace: 'pre-line' }}><i aria-hidden><Icon name="pin" /></i><span>{o.address}</span></p>
                  {o.phone && (
                    <p className="office__line"><i aria-hidden><Icon name="phone" /></i><a href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a></p>
                  )}
                  {o.email && (
                    <p className="office__line"><i aria-hidden><Icon name="mail" /></i><a href={`mailto:${o.email}`}>{o.email}</a></p>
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
