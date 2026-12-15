import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/site/Blocks'
import { ApplyForm } from '@/components/site/Forms'
import { Prose } from '@/components/site/Img'
import { fmtDate } from '@/lib/format'
import { getLiveJob, isOpen } from '@/lib/jobs'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = await getLiveJob((await params).slug)
  return v ? { title: `${v.title} (${v.location})`, description: v.summary } : {}
}

export default async function JobPage({ params }: Props) {
  const v = await getLiveJob((await params).slug)
  if (!v) notFound()
  const open = isOpen(v)

  return (
    <>
      <PageHero crumbs={[{ href: '/careers', label: 'Careers' }]} title={v.title} lead={v.summary} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            {v.body ? <Prose html={v.body} /> : null}
            {open && (
              <div id="apply" className="form-card" style={{ marginTop: 56 }}>
                <span className="eyebrow">Apply</span>
                <h2 className="h2" style={{ fontSize: 'clamp(28px,3vw,40px)', margin: '14px 0 28px' }}>Apply for this role</h2>
                <ApplyForm jobId={v.id} />
              </div>
            )}
          </div>
          <aside className="aside">
            <div className="facts">
              <dl>
                <div><dt>Location</dt><dd>{v.location}</dd></div>
                <div><dt>Job type</dt><dd>{v.job_type}</dd></div>
                {v.department && <div><dt>Team</dt><dd>{v.department}</dd></div>}
                <div><dt>{open ? 'Apply by' : 'Closed on'}</dt><dd>{fmtDate(v.closes_on + 'T12:00:00+03:00')}</dd></div>
              </dl>
              {open ? <a href="#apply" className="btn" style={{ marginTop: 24 }}>Apply now <span className="arrow">→</span></a> : <p className="muted" style={{ marginTop: 20 }}>This position is closed.</p>}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
