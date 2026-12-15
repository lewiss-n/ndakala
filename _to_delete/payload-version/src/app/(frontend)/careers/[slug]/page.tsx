import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/site/Blocks'
import { ApplyForm } from '@/components/site/Forms'
import { RichText } from '@/components/site/RichText'
import { getVacancy } from '@/lib/cms'
import { fmtDate } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = await getVacancy((await params).slug)
  return v ? { title: v.meta?.title || `${v.title} (${v.location})`, description: v.meta?.description || v.summary } : {}
}

export default async function VacancyPage({ params }: Props) {
  const v = await getVacancy((await params).slug)
  if (!v) notFound()
  const closed = new Date(v.closingDate) < new Date(new Date().setHours(0, 0, 0, 0))

  return (
    <>
      <PageHero crumbs={[{ href: '/careers', label: 'Careers' }]} title={v.title} lead={v.summary} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            <RichText data={v.description} />
            {!closed && v.acceptApplications && (
              <div id="apply" className="form-card" style={{ marginTop: 56 }}>
                <span className="eyebrow">Apply</span>
                <h2 className="h2" style={{ fontSize: 'clamp(28px,3vw,40px)', margin: '14px 0 28px' }}>Apply for this role</h2>
                <ApplyForm vacancyId={v.id} />
              </div>
            )}
          </div>
          <aside className="aside">
            <div className="facts">
              <dl>
                <div><dt>Location</dt><dd>{v.location}</dd></div>
                <div><dt>Job type</dt><dd>{v.type}</dd></div>
                {v.department && <div><dt>Team</dt><dd>{v.department}</dd></div>}
                <div><dt>{closed ? 'Closed on' : 'Apply by'}</dt><dd>{fmtDate(v.closingDate)}</dd></div>
              </dl>
              {!closed && v.acceptApplications && <a href="#apply" className="btn" style={{ marginTop: 24 }}>Apply now <span className="arrow">→</span></a>}
              {closed && <p className="muted" style={{ marginTop: 20 }}>This position is closed.</p>}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
