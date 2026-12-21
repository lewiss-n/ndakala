import { advisory } from './advisory'
import { audit } from './audit'
import { consulting } from './consulting'
import { explainersAdvisoryConsulting } from './explainers-advisory-consulting'
import { explainersAuditTax } from './explainers-audit-tax'
import { tax } from './tax'
import type { Explainer, PracticeArea, SectorKey, SubService } from './types'

export type { Explainer, PracticeArea, SectorKey, SubService }

const explainers: Record<string, Explainer> = { ...explainersAuditTax, ...explainersAdvisoryConsulting }

/** Every service line, with each service’s in-depth explainer attached. */
export const practiceAreas: PracticeArea[] = [audit, tax, advisory, consulting].map((a) => ({
  ...a,
  subs: a.subs.map((s) => ({ ...s, explain: s.explain ?? explainers[s.slug] })),
}))

export const practiceFor = (serviceSlug: string) => practiceAreas.find((p) => p.service === serviceSlug)

export const subService = (serviceSlug: string, sub: string) => practiceFor(serviceSlug)?.subs.find((s) => s.slug === sub)

export const SECTOR_LABELS: Record<SectorKey, string> = {
  corporate: 'Corporate & trading organisations',
  pbo: 'Public benefit organisations',
  financial: 'Financial institutions',
  public: 'Public sector',
}

/** Position of each sector in firm.ts `sectors`. */
export const SECTOR_ORDER: Record<SectorKey, number> = { corporate: 1, pbo: 2, financial: 3, public: 4 }
