'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { TEAMS } from '@/content/teams'

export type DirPerson = {
  slug: string
  name: string
  display: string
  role: string
  group: 'board' | 'partners' | 'technical'
  summary?: string
  why?: string
  specialism?: string
  credentials?: string
  photo: string
  office?: string
  metrics: { value: string; label: string }[]
  lines: string[]
  sectors: string[]
}


const NOTES: Record<string, string> = {
  all: 'Our Advisory Board, Partners and Senior Management team. Filter by team or service, or open a quick view.',
  board: 'Seasoned business leaders who guide the firm’s strategy and challenge our thinking. Our partners also sit on the Advisory Board.',
  partners: 'The partners lead every client relationship, sign our opinions and are on hand throughout each engagement.',
  technical: 'Directors and managers who specialise by service and sector, and run your engagement day to day.',
}

/** Directory of the firm’s senior people: team tabs, service filter, search and a quick view panel. */
export function PeopleDirectory({ people, initial = 'all', lines }: { people: DirPerson[]; initial?: string; lines: string[] }) {
  const [team, setTeam] = useState(initial)
  const [line, setLine] = useState('')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<DirPerson | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const shown = useMemo(
    () =>
      people.filter(
        (p) =>
          (team === 'all' || p.group === team) &&
          (!line || p.lines.includes(line)) &&
          (!q || `${p.name} ${p.role} ${p.specialism ?? ''}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [people, team, line, q],
  )

  // Keep the address in step with the tab, so each team has its own link
  const pickTeam = (key: string) => {
    setTeam(key)
    const t = TEAMS.find((x) => x.key === key)
    window.history.replaceState(null, '', t?.slug ? `/people/${t.slug}` : '/people')
  }

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <div className="dir-tabs" role="tablist" aria-label="Teams">
        {TEAMS.map((t) => (
          <button key={t.key} role="tab" aria-selected={team === t.key} className="dir-tab" onClick={() => pickTeam(t.key)}>
            {t.label}
            <span>{t.key === 'all' ? people.length : people.filter((p) => p.group === t.key).length}</span>
          </button>
        ))}
      </div>
      <p className="dir-note">{NOTES[team]}</p>

      <div className="dir-tools">
        <div className="chips" role="group" aria-label="Filter by service">
          <button className="chip" aria-pressed={!line} onClick={() => setLine('')}>All services</button>
          {lines.map((l) => (
            <button key={l} className="chip" aria-pressed={line === l} onClick={() => setLine(line === l ? '' : l)}>{l}</button>
          ))}
        </div>
        <input className="dir-search" type="search" placeholder="Search by name or role" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search people" />
      </div>

      <p className="dir-count" aria-live="polite">{shown.length} {shown.length === 1 ? 'person' : 'people'}</p>

      <div className="dir-grid">
        {shown.map((p) => {
          const lead = p.metrics.find((m) => /\d/.test(m.value))
          return (
            <article className="dir-card" key={p.slug}>
              <Link href={`/people/${p.slug}`} className="dir-card__photo" tabIndex={-1} aria-hidden>
                <Image src={p.photo} alt="" width={600} height={750} sizes="(min-width: 1000px) 25vw, 50vw" />
                {lead && (
                  <span className="person__metric">
                    <b>{lead.value}</b>
                    <span>{lead.label}</span>
                  </span>
                )}
              </Link>
              <span className="dir-card__team">{TEAMS.find((t) => t.key === p.group)?.label}</span>
              <h3><Link href={`/people/${p.slug}`}>{p.display}</Link></h3>
              <p className="dir-card__role">{p.role}{p.office ? ` · ${p.office}` : ''}</p>
              {p.summary && <p className="dir-card__sum">{p.summary}</p>}
              <div className="dir-card__actions">
                <button className="dir-card__qv" onClick={() => setOpen(p)}>Quick view</button>
                <Link href={`/people/${p.slug}`} className="person__more">Full profile <span aria-hidden>→</span></Link>
              </div>
            </article>
          )
        })}
      </div>
      {shown.length === 0 && <p className="dir-empty">No one matches those filters.</p>}

      {open && (
        <div className="qv" role="dialog" aria-modal="true" aria-labelledby="qv-title" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="qv__panel">
            <button ref={closeRef} className="qv__close" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <div className="qv__head">
              <div className="qv__photo"><Image src={open.photo} alt={open.name} width={300} height={375} /></div>
              <div>
                <span className="dir-card__team">{TEAMS.find((t) => t.key === open.group)?.label}</span>
                <h2 id="qv-title">{open.display}</h2>
                <p className="dir-card__role">{open.role}</p>
                {open.credentials && <p className="tag">{open.credentials}</p>}
              </div>
            </div>
            {open.metrics.length > 0 && (
              <div className="qv__metrics">
                {open.metrics.map((m) => (
                  <div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>
                ))}
              </div>
            )}
            {open.why && <p className="qv__why">{open.why}</p>}
            {open.lines.length > 0 && <p className="qv__meta"><b>Services:</b> {open.lines.join(', ')}</p>}
            {open.sectors.length > 0 && <p className="qv__meta"><b>Sectors:</b> {open.sectors.join(', ')}</p>}
            <Link href={`/people/${open.slug}`} className="btn" style={{ marginTop: 20 }}>
              View full profile <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
