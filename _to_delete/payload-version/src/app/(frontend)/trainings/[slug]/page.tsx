import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/site/Blocks'
import { RegisterForm } from '@/components/site/Forms'
import { Img } from '@/components/site/Img'
import { RichText } from '@/components/site/RichText'
import { getTraining, isUpcoming } from '@/lib/cms'
import { fmtDate, fmtTime, kes } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTraining((await params).slug)
  return t ? { title: t.meta?.title || t.title, description: t.meta?.description || t.summary } : {}
}

export default async function TrainingPage({ params }: Props) {
  const t = await getTraining((await params).slug)
  if (!t) notFound()
  const open = isUpcoming(t) && t.registrationOpen

  return (
    <>
      <PageHero crumbs={[{ href: '/trainings', label: 'Trainings & events' }]} title={t.title} lead={t.summary} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            {t.coverImage && typeof t.coverImage === 'object' && (
              <div className="article-cover" style={{ aspectRatio: 'auto', marginTop: 0 }}>
                <Img media={t.coverImage} priority sizes="(min-width: 1000px) 760px, 100vw" />
              </div>
            )}
            <RichText data={t.content} />
          </div>
          <aside className="aside">
            <div className="facts">
              <dl>
                <div><dt>Date</dt><dd>{fmtDate(t.startDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}{t.endDate && fmtDate(t.endDate) !== fmtDate(t.startDate) ? ` to ${fmtDate(t.endDate)}` : ''}</dd></div>
                <div><dt>Time</dt><dd>{fmtTime(t.startDate)}{t.endDate ? ` – ${fmtTime(t.endDate)}` : ''} (EAT)</dd></div>
                <div><dt>Format</dt><dd>{t.format}{t.venue ? ` · ${t.venue}` : ''}</dd></div>
                <div><dt>Fee</dt><dd>{kes(t.fee)}{t.fee ? ' per person' : ''}</dd></div>
                {t.cpdPoints ? <div><dt>CPD</dt><dd>{t.cpdPoints} points</dd></div> : null}
              </dl>
              <hr className="rule" style={{ margin: '24px 0' }} />
              {open ? (
                <>
                  <h2 className="h3" style={{ marginBottom: 18 }}>Reserve your seat</h2>
                  <RegisterForm trainingId={t.id} />
                </>
              ) : (
                <p className="muted" style={{ margin: 0 }}>{isUpcoming(t) ? 'Registration is closed.' : 'This training has taken place.'}</p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
