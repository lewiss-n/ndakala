import type { Metadata } from 'next'
import { CTA } from '@/components/site/Blocks'
import { PeopleHero, PeopleSection } from '@/components/site/People'

export const metadata: Metadata = {
  title: 'Our people',
  description: 'Meet the Advisory Board, Partners and Senior Management team of Ndakala Advisory: their experience, what they do and how they help clients.',
}

export default function PeoplePage() {
  return (
    <>
      <PeopleHero />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <PeopleSection />
        </div>
      </section>
      <CTA />
    </>
  )
}
