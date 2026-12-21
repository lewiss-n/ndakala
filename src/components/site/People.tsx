import { people, services } from '@/content/firm'
import { practiceFor } from '@/content/practice'
import { fullName } from '@/lib/format'
import { PageHero } from './Blocks'
import { TEAMS } from '@/content/teams'
import { PeopleDirectory, type DirPerson } from './PeopleDirectory'

const SHORT: Record<string, string> = {
  'audit-and-assurance': 'Audit & Assurance',
  'tax-advisory-and-compliance': 'Tax',
  'it-and-advisory-services': 'Advisory',
  'consulting-services': 'Consulting',
}
export const SERVICE_LINES = Object.values(SHORT)

/** The firm’s senior people (Advisory Board, Partners, Senior Management), ready for the directory. */
export function directoryPeople(): DirPerson[] {
  return people.map((p) => {
    const lines = services
      .filter((s) => s.leads.some((l) => l.slug === p.slug) || practiceFor(s.slug)?.subs.some((x) => x.lead === p.slug))
      .map((s) => SHORT[s.slug])
    return {
      slug: p.slug,
      name: p.name,
      display: fullName(p),
      role: p.role,
      group: p.group,
      summary: p.summary,
      why: p.why,
      specialism: p.specialism,
      credentials: p.credentials,
      photo: p.photo,
      office: p.office,
      metrics: [...(p.metrics ?? [])],
      lines,
      sectors: [...(p.sectors ?? [])],
    }
  })
}

export const teamFromSlug = (slug?: string) => TEAMS.find((t) => t.slug && t.slug === slug)

export function PeopleSection({ initial = 'all' }: { initial?: string }) {
  return <PeopleDirectory people={directoryPeople()} initial={initial} lines={SERVICE_LINES} />
}

export function PeopleHero() {
  return (
    <PageHero
      eyebrow="Our people"
      title={<>Meet the people behind <em>every opinion we sign.</em></>}
      lead="Partners with decades at senior level in audit, tax and finance, an Advisory Board of chief executives and governance leaders, and specialist managers for each sector we serve."
    />
  )
}

