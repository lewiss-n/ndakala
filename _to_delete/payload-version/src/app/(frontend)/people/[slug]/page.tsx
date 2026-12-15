import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CTA } from '@/components/site/Blocks'
import { Img } from '@/components/site/Img'
import { Reveal } from '@/components/site/Reveal'
import { RichText } from '@/components/site/RichText'
import { getPerson } from '@/lib/cms'
import { fullName } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPerson((await params).slug)
  return p ? { title: `${fullName(p)}, ${p.role}` } : {}
}

export default async function PersonPage({ params }: Props) {
  const p = await getPerson((await params).slug)
  if (!p) notFound()
  return (
    <>
      <section className="section">
        <div className="wrap person-hero" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,0.8fr) minmax(0,1.2fr)', gap: 'clamp(32px,6vw,96px)', alignItems: 'start' }}>
          <Reveal>
            <div className="person__photo" style={{ borderRadius: 14 }}>
              <Img media={p.photo} priority sizes="(min-width: 900px) 40vw, 100vw" fallbackAlt={p.name} />
            </div>
          </Reveal>
          <div>
            <nav className="crumbs"><Link href="/#people">Our people</Link></nav>
            <h1 style={{ fontSize: 'clamp(40px,5vw,64px)', margin: '20px 0 12px' }}>{fullName(p)}</h1>
            <p className="lead" style={{ margin: 0 }}>{p.role}</p>
            {p.credentials && <p className="tag" style={{ marginTop: 12 }}>{p.credentials}</p>}
            <div style={{ marginTop: 40 }}>
              <RichText data={p.bio} />
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
              {p.email && <a className="btn" href={`mailto:${p.email}`}>Email {p.name.split(' ')[0]} <span className="arrow">→</span></a>}
              {p.linkedin && <a className="btn btn--ghost" href={p.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            </div>
          </div>
        </div>
        <style>{`@media (max-width: 860px){.section .wrap[style]{grid-template-columns:1fr !important}}`}</style>
      </section>
      <CTA />
    </>
  )
}
