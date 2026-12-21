import type { SectorKey } from './practice/types'

/** In-depth content for each sector page (/sectors/<slug>). */
export type SectorPage = {
  slug: string
  key: SectorKey
  headline: string
  intro: readonly string[]
  regulators: readonly { name: string; note: string }[]
  issues: readonly { title: string; text: string }[]
  /** Services most relevant to the sector: [service line slug, service slug]. */
  services: readonly (readonly [string, string])[]
  leads: readonly string[]
  insightCategories: readonly string[]
}

export const sectorPages: SectorPage[] = [
  {
    slug: 'corporate-and-trading',
    key: 'corporate',
    headline: 'Audit, tax and advisory for businesses from family enterprises to multinational subsidiaries.',
    intro: [
      'Companies in Kenya and Uganda operate in one of the fastest-changing tax and regulatory environments in Africa. Every invoice now flows through eTIMS, KRA matches returns against third-party data, and from 2027 it will pre-fill returns. At the same time, owners and boards need reliable numbers to borrow, invest and grow.',
      'We work with manufacturers, construction firms, oil and gas businesses, hotels and tour operators, logistics companies, retailers, distributors and professional services firms, from owner-managed businesses to the local subsidiaries of international groups.',
    ],
    regulators: [
      { name: 'Kenya Revenue Authority and Uganda Revenue Authority', note: 'Income tax, VAT, excise, customs and eTIMS.' },
      { name: 'Business Registration Service', note: 'Company filings and beneficial ownership.' },
      { name: 'Competition Authority of Kenya and COMESA', note: 'Mergers, acquisitions and competition.' },
      { name: 'Office of the Data Protection Commissioner', note: 'Personal data held about customers and staff.' },
      { name: 'Capital Markets Authority', note: 'For listed companies and those raising capital.' },
    ],
    issues: [
      { title: 'eTIMS and pre-filled returns', text: 'Expenses without eTIMS invoices are not deductible, and from January 2027 KRA will pre-fill returns from its own data. Books must reconcile to what KRA sees.' },
      { title: 'Transfer pricing', text: 'Subsidiaries of groups face close scrutiny of management fees, royalties and intra-group loans.' },
      { title: 'Cost and margin pressure', text: 'Energy and input costs are rising faster than general inflation, and lending rates remain high.' },
      { title: 'Growth and transactions', text: 'Acquisitions, investment and succession in family businesses need clean accounts, a tax health check and sound valuation.' },
    ],
    services: [
      ['audit-and-assurance', 'statutory-audit'],
      ['tax-advisory-and-compliance', 'tax-health-checks'],
      ['tax-advisory-and-compliance', 'transfer-pricing'],
      ['it-and-advisory-services', 'due-diligence'],
      ['it-and-advisory-services', 'business-valuation'],
      ['consulting-services', 'accounting-and-management-reporting'],
    ],
    leads: ['domminick-nzuki', 'wilberforce-amugune', 'noah-ndakala'],
    insightCategories: ['tax', 'economy', 'advisory'],
  },
  {
    slug: 'public-benefit-organisations',
    key: 'pbo',
    headline: 'Accountability that donors, members and regulators can see, for NGOs, foundations and faith-based organisations.',
    intro: [
      'Public benefit organisations are accountable to many audiences at once: donors who require project audits in their own formats, members and boards, the tax authority, and now the Public Benefit Organizations Regulatory Authority. The PBO Regulations, 2026 brought the PBO Act fully into force and replaced the old NGO regime, with a transition deadline of 13 May 2027 for existing NGOs.',
      'We audit and advise local and international NGOs, associations and membership clubs, missionary hospitals and schools, faith-based organisations, and charitable trusts and foundations.',
    ],
    regulators: [
      { name: 'Public Benefit Organizations Regulatory Authority', note: 'Registration, transition from the NGO regime, annual reporting and material changes.' },
      { name: 'Kenya Revenue Authority', note: 'Income tax exemption, PAYE, withholding tax and VAT.' },
      { name: 'Donors and funders', note: 'Grant agreements with their own audit and reporting requirements.' },
      { name: 'Registrar of Societies and other registrars', note: 'For associations, clubs and trusts.' },
    ],
    issues: [
      { title: 'PBO transition', text: 'Existing NGOs must complete their transition filings, with a constitution aligned to the PBO Act, by 13 May 2027.' },
      { title: 'Donor compliance', text: 'Multiple grants mean multiple audits, budgets and eligibility rules, which need to be managed together.' },
      { title: 'Tax exemption and business activities', text: 'PBOs may now run income-generating activities, which affects their tax position and exemption.' },
      { title: 'Governance', text: 'Boards need clear policies, conflict-of-interest rules and financial oversight.' },
    ],
    services: [
      ['audit-and-assurance', 'special-purpose-audits'],
      ['audit-and-assurance', 'statutory-audit'],
      ['tax-advisory-and-compliance', 'tax-exemptions-and-refunds'],
      ['it-and-advisory-services', 'strategy-and-feasibility-studies'],
      ['consulting-services', 'payroll'],
      ['consulting-services', 'hr-outsourcing-and-advisory'],
    ],
    leads: ['emmanuel-kyalo', 'noah-ndakala'],
    insightCategories: ['sectors', 'governance', 'tax'],
  },
  {
    slug: 'financial-institutions',
    key: 'financial',
    headline: 'Specialist audit, risk and regulatory support for SACCOs, lenders, insurers and pension schemes.',
    intro: [
      'Financial institutions are judged by the quality of their governance and risk management as much as by their results. Regulators are raising the bar: SASRA has tightened oversight of SACCOs, every non-deposit-taking lender now needs CBK licensing, banks must hold at least KES 5 billion in core capital, and the Insurance Regulatory Authority is reshaping its rules.',
      'We audit and advise deposit-taking and non-deposit-taking SACCOs, micro-lenders and microfinance institutions, investment companies, insurance companies and brokers, pension schemes and banks, with a dedicated SACCO audit manager and a partner who has led risk and internal audit at financial institutions.',
    ],
    regulators: [
      { name: 'Sacco Societies Regulatory Authority (SASRA)', note: 'Licensing, prudential standards and returns for SACCOs.' },
      { name: 'Central Bank of Kenya', note: 'Banks, microfinance banks and non-deposit-taking credit providers.' },
      { name: 'Retirement Benefits Authority', note: 'Pension schemes and their investments.' },
      { name: 'Insurance Regulatory Authority', note: 'Insurers and intermediaries.' },
      { name: 'Capital Markets Authority', note: 'Fund managers, investment companies and collective schemes.' },
      { name: 'Financial Reporting Centre', note: 'Anti-money laundering obligations.' },
    ],
    issues: [
      { title: 'Credit risk and IFRS 9', text: 'Loan classification and expected credit loss provisions are the biggest judgements in a lender’s accounts.' },
      { title: 'Regulatory compliance', text: 'Prudential ratios, returns and governance are under closer scrutiny, and non-compliance can stop dividends.' },
      { title: 'New licensing', text: 'Non-bank lenders must meet CBK’s 2026 regulations on licensing, data consent and fair collection.' },
      { title: 'Systems and data', text: 'Core systems must be controlled, and member and customer data protected.' },
    ],
    services: [
      ['audit-and-assurance', 'statutory-audit'],
      ['audit-and-assurance', 'internal-audit'],
      ['audit-and-assurance', 'systems-audit'],
      ['audit-and-assurance', 'forensic-audit'],
      ['it-and-advisory-services', 'risk-management-and-internal-controls'],
      ['tax-advisory-and-compliance', 'tax-health-checks'],
    ],
    leads: ['moses-njagi', 'abraham-kiptum', 'noah-ndakala'],
    insightCategories: ['sectors', 'economy', 'audit'],
  },
  {
    slug: 'public-sector',
    key: 'public',
    headline: 'Audit, internal audit and advisory for government bodies that manage public funds.',
    intro: [
      'Public institutions are accountable to Parliament, county assemblies and citizens for how they use public money. They report under IPSAS, are audited under the Public Audit Act, and must meet the requirements of the Public Finance Management Act and the Mwongozo code of governance for state corporations.',
      'We work with government institutions, state-owned companies, parastatals, public learning institutions, public hospitals and retirement benefits schemes for public employees.',
    ],
    regulators: [
      { name: 'Office of the Auditor-General', note: 'Audits public bodies and may engage private firms.' },
      { name: 'The National Treasury', note: 'Public finance management and reporting.' },
      { name: 'Public Sector Accounting Standards Board', note: 'Sets IPSAS-based reporting frameworks.' },
      { name: 'State Corporations Advisory Committee', note: 'Governance of state corporations.' },
      { name: 'Public Procurement Regulatory Authority', note: 'Procurement rules and compliance.' },
    ],
    issues: [
      { title: 'IPSAS reporting', text: 'Accrual-based IPSAS reporting requires strong asset registers, revenue recognition and reconciliations.' },
      { title: 'Internal audit and risk', text: 'Audit committees need effective internal audit and risk management under the PFM Act and Mwongozo.' },
      { title: 'Procurement and value for money', text: 'Procurement is the area of highest fraud risk and public scrutiny.' },
      { title: 'Strategy and performance', text: 'Strategic plans and performance contracts must be credible and measurable.' },
    ],
    services: [
      ['audit-and-assurance', 'internal-audit'],
      ['audit-and-assurance', 'special-purpose-audits'],
      ['audit-and-assurance', 'statutory-audit'],
      ['it-and-advisory-services', 'risk-management-and-internal-controls'],
      ['it-and-advisory-services', 'strategy-and-feasibility-studies'],
      ['consulting-services', 'organisational-development'],
    ],
    leads: ['abraham-kiptum', 'alfred-indeche'],
    insightCategories: ['governance', 'economy', 'audit'],
  },
]

export const sectorPage = (slug: string) => sectorPages.find((s) => s.slug === slug)
