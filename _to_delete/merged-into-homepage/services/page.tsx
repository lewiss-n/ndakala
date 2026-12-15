import type { Metadata } from 'next'
import Link from 'next/link'
import { CTA, PageHero } from '@/components/site/Blocks'
import { Reveal } from '@/components/site/Reveal'
import { getServices } from '@/lib/cms'

export const metadata: Metadata = { title: 'Services', description: 'Audit & assurance, tax, advisory and consulting services from Ndakala Advisory.' }

export default async function ServicesPage() {
  const services = await getServices()
  return (
    <>
      <PageHero eyebrow="Services" title={<>Advice that goes <em>beyond compliance.</em></>} lead="Four service lines, one integrated team. We combine technical depth with practical experience of how the rules are applied in East Africa." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="services">
            {services.map((s, i) => (
              <Link href={`/services/${s.slug}`} className="svc" key={s.id}>
                <span className="svc__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="svc__go" aria-hidden>→</span>
                <h3 className="h3">{s.title}</h3>
                <p>{s.summary}</p>
                <ul>{(s.offerings || []).map((o) => <li key={o.id}>{o.name}</li>)}</ul>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  )
}
