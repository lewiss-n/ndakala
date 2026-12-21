/** Article categories (safe to use in browser code). */
export const INSIGHT_CATEGORIES = [
  { label: 'Tax', value: 'tax' },
  { label: 'Economic outlook', value: 'economy' },
  { label: 'Sector updates', value: 'sectors' },
  { label: 'Audit & Assurance', value: 'audit' },
  { label: 'Advisory', value: 'advisory' },
  { label: 'Governance & Risk', value: 'governance' },
  { label: 'Technology', value: 'technology' },
  { label: 'Firm news', value: 'news' },
]

export const INSIGHT_LABELS: Record<string, string> = Object.fromEntries(INSIGHT_CATEGORIES.map((c) => [c.value, c.label]))
