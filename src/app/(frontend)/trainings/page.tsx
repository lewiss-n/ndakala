import type { Metadata } from 'next'
import { CTA, Empty, PageHero, TrainingRow } from '@/components/site/Blocks'
import { Reveal } from '@/components/site/Reveal'
import { ForumCards } from '@/components/site/Sections'
import { forums as forumText } from '@/content/firm'
import { galleryPhotos } from '@/lib/inbox'
import { isUpcoming, listTrainings } from '@/lib/trainings'

export const metadata: Metadata = { title: 'Trainings & events', description: 'Tax breakfasts, compliance forums, workshops and courses by Ndakala Advisory.' }

export default async function TrainingsPage() {
  const [all, photos] = await Promise.all([listTrainings({ live: true }), galleryPhotos()])
  const forums = forumText.map((f) => ({ ...f, photos: photos.get(f.name) || [] }))
  const upcoming = all.filter(isUpcoming).reverse()
  const past = all.filter((t) => !isUpcoming(t)).slice(0, 12)
  return (
    <>
      <PageHero eyebrow="Trainings & events" title={<>Stay ahead of <em>every change.</em></>} lead="Tax breakfasts, compliance forums and practical workshops for boards, finance teams and business owners. Many sessions earn CPD points." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head"><div><span className="eyebrow">Upcoming</span><h2 className="h2">Coming up</h2></div></div>
          {upcoming.length ? (
            <div className="rows">{upcoming.map((t) => <TrainingRow t={t} key={t.id} />)}</div>
          ) : (
            <Empty title="New dates coming soon." text="Subscribe to our updates at the bottom of the page and we’ll tell you as soon as registration opens." />
          )}
        </div>
      </section>
      {forums.length > 0 && (
        <section className="section section--tint">
          <div className="wrap">
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">Our forums</span>
                <h2 className="h2">Moments from <em>past events.</em></h2>
              </Reveal>
            </div>
            <ForumCards forums={forums} full />
          </div>
        </section>
      )}
      {past.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head"><div><span className="eyebrow">Archive</span><h2 className="h2">Past trainings</h2></div></div>
            <div className="rows">{past.map((t) => <TrainingRow t={t} key={t.id} />)}</div>
          </div>
        </section>
      )}
      <CTA title="Need training tailored to your team?" label="Ask about in-house training" />
    </>
  )
}
