/** Shapes for the in-depth service content. */
/** In-depth explanation of what a service is: headed sections of paragraphs and lists. */
export type Explainer = readonly { h: string; p: readonly string[]; ul?: readonly string[] }[]

export type SectorKey = 'corporate' | 'pbo' | 'financial' | 'public'

export type SubService = {
  slug: string
  title: string
  /** One line, used on cards and in menus. */
  short: string
  /** Slug of the person to talk to. */
  lead?: string
  intro: readonly string[]
  /** “Understanding …”: what the service is, in depth. */
  explain?: Explainer
  /** Why it matters to the client. */
  why: string
  /** What we do. */
  scope: readonly string[]
  /** How we work, in order. */
  steps: readonly { title: string; text: string }[]
  /** What the client receives. */
  deliverables: readonly string[]
  /** Laws, standards and frameworks the work follows. */
  standards: readonly { name: string; note: string }[]
  /** Sectors we do this work for; their client references are shown. */
  sectors: readonly SectorKey[]
  /** Typical engagements: what the work looks like in practice. */
  practice?: readonly { title: string; text: string }[]
  /**
   * Named engagements the firm has approved for publication.
   * Leave empty until the client has agreed; the section is hidden when empty.
   */
  cases?: readonly { client: string; sector: string; text: string; year?: string }[]
  faqs: readonly { q: string; a: string }[]
}

export type PracticeArea = {
  /** Slug of the service this belongs to. */
  service: string
  headline: string
  context: readonly string[]
  pillars: readonly { title: string; text: string }[]
  subs: readonly SubService[]
}
