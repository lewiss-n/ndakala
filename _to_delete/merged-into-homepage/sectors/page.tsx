import type { Metadata } from 'next'
import { CTA, PageHero } from '@/components/site/Blocks'
import { Reveal } from '@/components/site/Reveal'
import { LogoMarquee } from '@/components/site/Sections'
import { getLogos, getSectors } from '@/lib/cms'

export const metadata: Metadata = { title: 'Sectors', description: 'Industries served by Ndakala Advisory: corporates, NGOs, financial institutions and the public sector.' }

export default async function SectorsPage() {
  const [sectors, logos] = await Promise.all([getSectors(), getLogos()])
  const clientLogos = logos.filter((l) => l.kind === 'client')
  return (
    <>
      <PageHero eyebrow="Sector expertise" title={<>Deep knowledge of <em>your industry.</em></>} lead="Every sector has its own regulators, reporting rules and risks. Our teams specialise so that our advice reflects how your industry really works." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: 'grid', gap: 16 }}>
          {sectors.map((s, i) => (
            <Reveal key={s.id} className="sector" delay={0.04}>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.3fr)', gap: 40 }} className="sector-row">
                <div>
                  <span className="svc__num" style={{ fontFamily: 'var(--font-display)', color: 'var(--blue)', fontSize: 22 }}>{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="h2" style={{ fontSize: 'clamp(28px,3vw,40px)', margin: '12px 0' }}>{s.title}</h2>
                  <p>{s.summary}</p>
                </div>
                <ul style={{ columns: 2, columnGap: 32 }}>
                  {(s.clients || []).map((c) => <li key={c.id} style={{ breakInside: 'avoid' }}>{c.name}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <style>{`@media (max-width: 760px){.sector-row{grid-template-columns:1fr !important}.sector-row ul{columns:1 !important}}`}</style>
      </section>
      {clientLogos.length > 0 && <LogoMarquee logos={clientLogos} label="A few of the organisations we work with" />}
      <div style={{ height: 'clamp(48px,7vw,96px)' }} />
      <CTA />
    </>
  )
}
