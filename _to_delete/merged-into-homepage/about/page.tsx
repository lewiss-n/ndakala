import type { Metadata } from 'next'
import { CTA, PageHero, PersonCard } from '@/components/site/Blocks'
import { Img } from '@/components/site/Img'
import { Reveal } from '@/components/site/Reveal'
import { RichText } from '@/components/site/RichText'
import { LogoGrid, LogoMarquee, Steps, Testimonials } from '@/components/site/Sections'
import { getAbout, getHomepage, getLogos, getPeople } from '@/lib/cms'

export const metadata: Metadata = { title: 'About us', description: 'Ndakala Advisory LLP: our story, mission, vision and values.' }

export default async function AboutPage() {
  const [about, home, people, logos] = await Promise.all([getAbout(), getHomepage(), getPeople(), getLogos()])
  const board = people.filter((p) => p.group === 'board')
  const partners = people.filter((p) => p.group === 'partners')
  const clientLogos = logos.filter((l) => l.kind === 'client')
  const partnerLogos = logos.filter((l) => l.kind === 'partner')

  return (
    <>
      <PageHero eyebrow="About us" title={about.headline} lead={about.intro} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,0.9fr)', gap: 'clamp(40px,6vw,96px)', alignItems: 'start' }} data-split>
          <Reveal>
            <RichText data={about.story} />
          </Reveal>
          {about.image && typeof about.image === 'object' && (
            <Reveal delay={0.1}>
              <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', aspectRatio: '4/5' }}>
                <Img media={about.image} sizes="(min-width: 900px) 40vw, 100vw" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 55%,rgba(11,23,48,.55))' }} />
              </div>
            </Reveal>
          )}
        </div>
        <style>{`@media (max-width: 900px){[data-split]{grid-template-columns:1fr !important}}`}</style>
      </section>

      {home.stats && home.stats.length > 0 && (
        <div className="wrap">
          <Reveal className="stats" delay={0.05}>
            {home.stats.map((s) => (
              <div className="stat" key={s.id}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      )}
      <div style={{ height: 'clamp(48px,7vw,96px)' }} />
      {clientLogos.length > 0 && <LogoMarquee logos={clientLogos} label="Some of the organisations we serve" />}
      <div style={{ height: 'clamp(24px,4vw,48px)' }} />

      {(about.mission || about.vision) && (
        <section className="section section--tint">
          <div className="wrap">
            <Reveal className="mv">
              {about.vision && <div><span className="eyebrow">Our vision</span><p>{about.vision}</p></div>}
              {about.mission && <div><span className="eyebrow">Our mission</span><p>{about.mission}</p></div>}
            </Reveal>
          </div>
        </section>
      )}

      {about.values && about.values.length > 0 && (
        <section className="section section--ink on-dark">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Core values</span>
                <h2 className="h2">What we <em>stand for.</em></h2>
              </Reveal>
            </div>
            <Reveal className="values">
              {about.values.map((v) => (
                <div className="value" key={v.id}>
                  <b>{v.title.charAt(0)}</b>
                  <h3 className="h3">{v.title}</h3>
                  {v.text && <p>{v.text}</p>}
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap band__grid" style={{ alignItems: 'start' }}>
          <Reveal>
            <span className="eyebrow">Global reach</span>
            <h2 className="h2" style={{ marginTop: 18 }}>{home.praxityTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ margin: 0 }}>{home.praxityText}</p>
            {home.praxityStats && (
              <div className="stats" style={{ gridTemplateColumns: `repeat(${home.praxityStats.length},1fr)`, marginTop: 32 }}>
                {home.praxityStats.map((s) => <div className="stat" key={s.id}><b>{s.value}</b><span>{s.label}</span></div>)}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {home.approach && home.approach.length > 0 && (
        <section className="section section--tint">
          <div className="wrap">
            <div className="section-head"><Reveal><span className="eyebrow">How we work</span><h2 className="h2">{home.approachTitle}</h2></Reveal></div>
            <Steps steps={home.approach} />
          </div>
        </section>
      )}

      {partners.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head"><Reveal><span className="eyebrow">Leadership</span><h2 className="h2">Our <em>partners.</em></h2></Reveal></div>
            <div className="people people--lg">{partners.map((p, i) => <PersonCard key={p.id} p={p} i={i} showBio />)}</div>
          </div>
        </section>
      )}

      {board.length > 0 && (
        <section className="section section--tint">
          <div className="wrap">
            <div className="section-head"><Reveal><span className="eyebrow">Governance</span><h2 className="h2">Advisory Board</h2></Reveal></div>
            <div className="people people--lg">{board.map((p, i) => <PersonCard key={p.id} p={p} i={i} showBio />)}</div>
          </div>
        </section>
      )}
      {home.testimonials && home.testimonials.length > 0 && (
        <section className="section section--ink on-dark">
          <div className="wrap">
            <div className="section-head"><Reveal><span className="eyebrow">Client voices</span><h2 className="h2">In our <em>clients’ words.</em></h2></Reveal></div>
            <Testimonials items={home.testimonials} />
          </div>
        </section>
      )}

      {partnerLogos.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head"><Reveal><span className="eyebrow">Partnerships & memberships</span><h2 className="h2">In good <em>company.</em></h2></Reveal></div>
            <LogoGrid logos={partnerLogos} />
          </div>
        </section>
      )}
      <CTA />
    </>
  )
}
