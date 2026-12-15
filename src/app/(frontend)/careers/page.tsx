import type { Metadata } from 'next'
import { CTA, Empty, PageHero, VacancyRow } from '@/components/site/Blocks'
import { Reveal } from '@/components/site/Reveal'
import { isOpen, listJobs } from '@/lib/jobs'

export const metadata: Metadata = { title: 'Careers', description: 'Open positions at Ndakala Advisory in Nairobi and Kampala.' }

const perks = [
  ['Learn from practitioners', 'Work alongside partners and managers with decades of audit, tax and advisory experience.'],
  ['Varied, meaningful work', 'Serve corporates, NGOs, SACCOs, banks and public bodies across Kenya and Uganda.'],
  ['Grow your career', 'Support for professional exams, CPD and a clear path from graduate to manager.'],
]

export default async function CareersPage() {
  const roles = (await listJobs({ live: true })).filter(isOpen).reverse()
  return (
    <>
      <PageHero eyebrow="Careers" title={<>Build your career <em>with us.</em></>} lead="We look for curious, principled people who want to help organisations grow, and who want to grow with us." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="reasons" style={{ marginBottom: 'clamp(56px,8vw,96px)' }}>
            {perks.map(([t, d], i) => (
              <Reveal className="reason" key={t} delay={i * 0.07}>
                <b>{i + 1}</b>
                <h3 className="h3">{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
          <div className="section-head">
            <div>
              <span className="eyebrow">Open positions</span>
              <h2 className="h2">{roles.length ? `${roles.length} open ${roles.length === 1 ? 'role' : 'roles'}` : 'Current openings'}</h2>
            </div>
          </div>
          {roles.length ? (
            <div className="rows">{roles.map((v) => <VacancyRow v={v} key={v.id} />)}</div>
          ) : (
            <Empty title="No open roles right now." text="We’re always happy to hear from talented people. Send your CV and a short note and we’ll keep it on file." href="/#contact" label="Get in touch" />
          )}
        </div>
      </section>
      <CTA title="Questions about working at Ndakala?" label="Contact our people team" />
    </>
  )
}
