import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CTA, PageHero, PersonCard } from '@/components/site/Blocks'
import { Reveal } from '@/components/site/Reveal'
import { ScrollSpy } from '@/components/site/ScrollSpy'
import { LogoGrid } from '@/components/site/Sections'
import { logos, personBySlug, sectors, services } from '@/content/firm'
import { practiceAreas, practiceFor, SECTOR_LABELS, SECTOR_ORDER } from '@/content/practice'

type Props = { params: Promise<{ slug: string; sub: string }> }

export const generateStaticParams = () => practiceAreas.flatMap((a) => a.subs.map((s) => ({ slug: a.service, sub: s.slug })))

function find(slug: string, sub: string) {
  const service = services.find((s) => s.slug === slug)
  const area = practiceFor(slug)
  const item = area?.subs.find((s) => s.slug === sub)
  return service && area && item ? { service, area, item } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, sub } = await params
  const f = find(slug, sub)
  return f ? { title: `${f.item.title} | ${f.service.title}`, description: f.item.short } : {}
}

export default async function SubServicePage({ params }: Props) {
  const { slug, sub } = await params
  const f = find(slug, sub)
  if (!f) notFound()
  const { service, area, item } = f
  const lead = item.lead ? personBySlug(item.lead) : undefined
  const clients = logos.filter((l) => l.kind === 'client' && l.sector && item.sectors.includes(l.sector))
  const idx = area.subs.findIndex((s) => s.slug === item.slug)
  const next = area.subs[(idx + 1) % area.subs.length]

  const spy = [
    { id: 'overview', label: 'Overview' },
    ...(item.explain?.length ? [{ id: 'understanding', label: `Understanding ${item.title.split(/ [&,]/)[0].toLowerCase()}` }] : []),
    { id: 'scope', label: 'What we do' },
    { id: 'approach', label: 'How we work' },
    { id: 'deliverables', label: 'What you receive' },
    { id: 'standards', label: 'Standards & regulation' },
    ...(item.practice?.length || item.cases?.length ? [{ id: 'practice', label: 'In practice' }] : []),
    { id: 'clients', label: 'Who we do it for' },
    { id: 'faqs', label: 'Questions' },
  ]

  return (
    <>
      <PageHero
        crumbs={[{ href: '/#services', label: 'Services' }, { href: `/services/${service.slug}`, label: service.title }]}
        title={item.title}
        lead={item.short}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split split--spy">
          <div className="deep">
            <section id="overview" className="anchor">
              <Reveal>
                <div className="prose prose--lead">
                  {item.intro.map((t) => <p key={t}>{t}</p>)}
                </div>
              </Reveal>
              <Reveal className="why">
                <span className="why__label">Why it matters</span>
                <p>{item.why}</p>
              </Reveal>
            </section>

            {item.explain && item.explain.length > 0 && (
              <section id="understanding" className="anchor explainer">
                <Reveal>
                  <span className="eyebrow">In depth</span>
                  <h2 className="deep__h" style={{ marginTop: 14 }}>Understanding {item.title.toLowerCase()}</h2>
                </Reveal>
                {item.explain.map((e, i) => (
                  <Reveal key={e.h} className="explainer__block">
                    <span className="explainer__n" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{e.h}</h3>
                      {e.p.map((t) => <p key={t.slice(0, 40)}>{t}</p>)}
                      {e.ul && <ul>{e.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
                    </div>
                  </Reveal>
                ))}
              </section>
            )}

            <section id="scope" className="anchor">
              <Reveal><h2 className="deep__h">What we do for you</h2></Reveal>
              <ul className="ticks">
                {item.scope.map((t, i) => (
                  <Reveal as="li" key={t} delay={(i % 4) * 0.04}>{t}</Reveal>
                ))}
              </ul>
            </section>

            <section id="approach" className="anchor">
              <Reveal><h2 className="deep__h">How we work</h2></Reveal>
              <ol className="timeline">
                {item.steps.map((st, i) => (
                  <Reveal as="li" key={st.title} delay={i * 0.06}>
                    <span className="timeline__n">{i + 1}</span>
                    <div>
                      <h3>{st.title}</h3>
                      <p>{st.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </section>

            <section id="deliverables" className="anchor">
              <Reveal><h2 className="deep__h">What you receive</h2></Reveal>
              <div className="deliverables">
                {item.deliverables.map((d, i) => (
                  <Reveal key={d} delay={(i % 3) * 0.05} className="deliverable">
                    <span aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                    <p>{d}</p>
                  </Reveal>
                ))}
              </div>
            </section>

            <section id="standards" className="anchor">
              <Reveal><h2 className="deep__h">Standards & regulation we work to</h2></Reveal>
              <dl className="standards">
                {item.standards.map((st, i) => (
                  <Reveal key={st.name} delay={(i % 3) * 0.05} className="standard">
                    <dt>{st.name}</dt>
                    <dd>{st.note}</dd>
                  </Reveal>
                ))}
              </dl>
            </section>

            {(item.practice?.length || item.cases?.length) ? (
              <section id="practice" className="anchor">
                <Reveal><h2 className="deep__h">What this looks like in practice</h2></Reveal>
                <div className="practice">
                  {item.cases?.map((c) => (
                    <Reveal key={c.client} className="practice__item practice__item--case">
                      <span className="tag">{c.sector}{c.year ? ` · ${c.year}` : ''}</span>
                      <h3>{c.client}</h3>
                      <p>{c.text}</p>
                    </Reveal>
                  ))}
                  {item.practice?.map((c, i) => (
                    <Reveal key={c.title} delay={i * 0.06} className="practice__item">
                      <span className="tag">Typical engagement</span>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                    </Reveal>
                  ))}
                </div>
              </section>
            ) : null}

            <section id="clients" className="anchor">
              <Reveal><h2 className="deep__h">Who we do it for</h2></Reveal>
              <div className="sector-chips">
                {item.sectors.map((k) => {
                  const sec = sectors.find((x) => x.order === SECTOR_ORDER[k])
                  return (
                    <Reveal key={k} className="sector-chip">
                      <h3>{SECTOR_LABELS[k]}</h3>
                      {sec && <p>{sec.clients.join(' · ')}</p>}
                    </Reveal>
                  )
                })}
              </div>
              {clients.length > 0 && (
                <>
                  <p className="muted small-print">Selected organisations from our client references in these sectors.</p>
                  <LogoGrid logos={clients.slice(0, 12)} />
                </>
              )}
            </section>

            <section id="faqs" className="anchor">
              <Reveal><h2 className="deep__h">Questions clients ask</h2></Reveal>
              <div className="faqs" style={{ marginTop: 20 }}>
                {item.faqs.map((q) => (
                  <details className="faq" key={q.q}>
                    <summary>{q.q}<i aria-hidden /></summary>
                    <p>{q.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <Reveal>
              <Link href={`/services/${service.slug}/${next.slug}`} className="nextcard">
                <span className="tag">Next in {service.title}</span>
                <b>{next.title}</b>
                <span>{next.short}</span>
                <i aria-hidden>→</i>
              </Link>
            </Reveal>
          </div>

          <aside className="aside">
            <ScrollSpy items={spy} />
            {lead && (
              <div className="facts lead-card" style={{ marginTop: 24 }}>
                <span className="eyebrow">Talk to</span>
                <div style={{ marginTop: 18 }}>
                  <PersonCard p={lead} compact />
                </div>
                <Link href={`/?service=${encodeURIComponent(service.title)}#contact`} className="btn" style={{ marginTop: 20 }}>
                  Get in touch <span className="arrow">→</span>
                </Link>
              </div>
            )}
            <div style={{ marginTop: 28 }}>
              <span className="eyebrow">More in {service.title}</span>
              <ul className="offerings offerings--links" style={{ marginTop: 12 }}>
                {area.subs.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/services/${service.slug}/${o.slug}`} className="link" aria-current={o.slug === item.slug ? 'page' : undefined}>{o.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CTA title={`Let’s talk about ${item.title.toLowerCase()}.`} href={`/?service=${encodeURIComponent(service.title)}#contact`} />
    </>
  )
}
