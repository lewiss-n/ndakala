import type { Metadata } from 'next'
import { CTA, PageHero, PersonCard } from '@/components/site/Blocks'
import { Reveal } from '@/components/site/Reveal'
import { getPeople } from '@/lib/cms'

export const metadata: Metadata = { title: 'Our people', description: 'Meet the advisory board, partners and team at Ndakala Advisory.' }

const groups = [
  { key: 'partners', title: 'Partners', lead: 'Senior practitioners who lead every engagement.' },
  { key: 'board', title: 'Advisory Board', lead: 'Experienced leaders who guide the firm’s strategy and growth.' },
  { key: 'technical', title: 'Technical Team', lead: 'Directors and managers who run our service lines day to day.' },
  { key: 'people', title: 'Our People', lead: 'The professionals behind our clients’ success.' },
] as const

export default async function PeoplePage() {
  const people = await getPeople()
  return (
    <>
      <PageHero eyebrow="Our people" title={<>The experts behind <em>the advice.</em></>} lead="More than 60 professionals across Nairobi and Kampala, combining decades of experience in audit, tax, advisory and human capital." />
      {groups.map((g, gi) => {
        const list = people.filter((p) => p.group === g.key)
        if (!list.length) return null
        return (
          <section key={g.key} className={`section${gi % 2 ? ' section--tint' : ''}`} style={gi === 0 ? { paddingTop: 0 } : undefined}>
            <div className="wrap">
              <div className="section-head">
                <Reveal>
                  <span className="eyebrow">{String(gi + 1).padStart(2, '0')}</span>
                  <h2 className="h2">{g.title}</h2>
                  <p className="lead">{g.lead}</p>
                </Reveal>
              </div>
              <div className={`people${g.key === 'partners' || g.key === 'board' ? ' people--lg' : ''}`}>
                {list.map((p, i) => <PersonCard key={p.id} p={p} i={i} showBio />)}
              </div>
            </div>
          </section>
        )
      })}
      <CTA title="Want to join the team?" href="/careers" label="See open roles" />
    </>
  )
}
