import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/site/Blocks'
import { BookingForm } from '@/components/site/Forms'
import { Img, Prose } from '@/components/site/Img'
import { imageUrl } from '@/lib/urls'
import { fmtDate, fmtTime, kes } from '@/lib/format'
import { canBook, getLiveTraining, isUpcoming, spacesLeft } from '@/lib/trainings'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getLiveTraining((await params).slug)
  return t ? { title: t.title, description: t.summary, openGraph: { siteName: 'Ndakala Advisory', locale: 'en_KE', images: [t.cover ? imageUrl(t.cover) : '/brand/og-default.jpg'] } } : {}
}

export default async function TrainingPage({ params }: Props) {
  const t = await getLiveTraining((await params).slug)
  if (!t) notFound()
  const left = spacesLeft(t)
  const sameDay = !t.ends_at || fmtDate(t.ends_at) === fmtDate(t.starts_at)

  return (
    <>
      <PageHero crumbs={[{ href: '/trainings', label: 'Trainings & events' }]} title={t.title} lead={t.summary} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            {t.cover && (
              <div className="article-cover" style={{ aspectRatio: 'auto', marginTop: 0 }}>
                <Img src={imageUrl(t.cover)} alt="" priority sizes="(min-width: 1000px) 760px, 100vw" />
              </div>
            )}
            {t.body ? <Prose html={t.body} /> : null}
          </div>
          <aside className="aside">
            <div className="facts">
              <dl>
                <div><dt>Date</dt><dd>{fmtDate(t.starts_at, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}{!sameDay ? ` to ${fmtDate(t.ends_at)}` : ''}</dd></div>
                <div><dt>Time</dt><dd>{fmtTime(t.starts_at)}{t.ends_at && sameDay ? ` – ${fmtTime(t.ends_at)}` : ''} (EAT)</dd></div>
                <div><dt>Where</dt><dd>{t.format}{t.venue ? ` · ${t.venue}` : ''}</dd></div>
                <div><dt>Fee</dt><dd>{kes(t.fee)}{t.fee ? ' per person' : ''}</dd></div>
                {t.cpd_points ? <div><dt>CPD</dt><dd>{t.cpd_points} points</dd></div> : null}
                {left !== null && isUpcoming(t) ? <div><dt>Places left</dt><dd>{left}</dd></div> : null}
              </dl>
              <hr className="rule" style={{ margin: '24px 0' }} />
              {canBook(t) ? (
                <>
                  <h2 className="h3" style={{ marginBottom: 18 }}>Book your place</h2>
                  <BookingForm trainingId={t.id} />
                </>
              ) : (
                <p className="muted" style={{ margin: 0 }}>{!isUpcoming(t) ? 'This training has taken place.' : left === 0 ? 'This training is fully booked.' : 'Booking is closed.'}</p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
