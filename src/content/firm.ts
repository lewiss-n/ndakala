/**
 * The firm's content: people, services, sectors and the text on the homepage.
 * Taken from the 2026 company profile and the old website. Edit here and redeploy to change it.
 */

const peopleData = [
  // Advisory board
  {
    slug: 'peter-reinartz', name: 'Peter Reinartz', role: 'Chairman of the Advisory Board', credentials: 'MBA, MBE, BBIT', group: 'board', order: 1,
    bio: [
      'Peter Reinartz holds a Master of Business Engineering from Brussels University and an MBA from Louvain University. Since 1985 he has held executive roles with international groups including Philips, UPC and Orange, focusing on telecoms, IT, infrastructure and multi-play services.',
      'He has lived and worked in Kenya since 2008, as Managing Director of Telkom Kenya (launching the Orange mobile network), Wananchi Group (launching Zuku) and Eaton Towers Kenya. Since 2015 he has focused on impact start-ups through Balozi Services, supporting young East African entrepreneurs.',
      'He has served on the boards of Kenya Postel Directories, TEAMS and Azuri Technologies, and has been a non-executive director at Compulynx since 2016.',
    ],
  },
  {
    slug: 'joseph-mwangi', name: 'Joseph Mwangi', role: 'Member of the Advisory Board', credentials: 'CPAK, MBA, BBA', group: 'board', order: 2,
    bio: [
      'Joseph Mwangi Kamau has more than 20 years of experience in FMCG demand planning, sales and marketing, and is Head of Trade at a multinational manufacturer operating across Eastern Africa.',
      'He consults across manufacturing, real estate and finance, and is a trained mentor and coach to young professionals and business executives. He founded Business Incubation Africa, a hub for coaching and mentoring start-ups.',
      'Joseph is a member of ICPAK and the Marketing Society of Kenya, and holds a Bachelor of Commerce in Finance and an MBA in Strategic Management from USIU-Africa.',
    ],
  },
  {
    slug: 'caren-wakoli', name: 'Caren Wakoli', role: 'Member of the Advisory Board', credentials: 'BCom Sociology, MA International Studies', group: 'board', order: 3,
    bio: [
      'Caren Wakoli is the Founder and Executive Director of Emerging Leaders Foundation–Africa, a non-profit dedicated to nurturing ethical, values-driven leaders across the continent. She brings more than two decades of experience in leadership development, governance, democracy and youth empowerment.',
      'Caren is an Obama Foundation Leader, an Eisenhower Global Women Leaders Fellow and a Stanford University Fisher Family Fellow, and has been named among the Top 100 Most Influential African Women.',
    ],
  },
  // Partners
  {
    slug: 'noah-ndakala', honorific: 'CPA', name: 'Noah Ndakala', role: 'Managing Partner', credentials: 'CPA, CS, MBA, B.Com, FHRM, CIA', group: 'partners', order: 1,
    bio: [
      'CPA Noah Ndakala is the founder and Managing Partner of Ndakala Advisory LLP, with more than 25 years of experience in audit, tax and business advisory. Before founding the firm he spent over 20 years at leading local and international audit firms at senior and partner level.',
      'He advises clients in financial services, real estate, manufacturing, oil and gas, the public sector and public benefit organisations. He is a practising member of ICPAK, ICPAU, ICS, the Institute of Internal Auditors and IHRM, and holds a Bachelor of Commerce in Finance and an MBA in Strategic Management from USIU-Africa.',
    ],
  },
  {
    slug: 'abraham-kiptum', honorific: 'CPA', name: 'Abraham Kiptum', role: 'Senior Partner', credentials: 'MBA, B.Com, CPAK, IIA K, IOD', group: 'partners', order: 2,
    bio: [
      'CPA Abraham K. Kiptum brings more than 30 years of experience in audit, tax and business advisory. Before joining Ndakala Advisory he oversaw financial reporting, enterprise risk and internal audit at institutions including PostBank and the Tourism Fund, leading large teams at C-suite level.',
      'He is a practising member of ICPAK and the Institute of Internal Auditors, holds a Bachelor of Commerce in Finance and a Master’s in Corporate Management, and has served on the boards of the KCA University Alumni Association, IIA and ICPAK committees.',
    ],
  },
  {
    slug: 'christine-mayengo', honorific: 'CPA', name: 'Christine Mayengo', role: 'Managing Partner, Uganda', credentials: 'CPAK, CPAU, MBA, BCom', group: 'partners', order: 3, office: 'Kampala',
    bio: ['CPA Christine Mayengo is Managing Partner at Ndakala & Partners LLP, the firm’s Uganda affiliate, with more than 20 years of experience in accounting, company secretarial work, receivership, financial management and audit across Kenya and Uganda.'],
  },
  // Technical team
  { slug: 'wilberforce-amugune', honorific: 'CPA', name: 'Wilberforce Amugune', role: 'Director, Assurance & Corporate Finance', group: 'technical', order: 1 },
  { slug: 'linnet-idagiza', honorific: 'CHRPK', name: 'Linnet Idagiza', role: 'Director, Human Capital / People & Culture', group: 'technical', order: 2 },
  { slug: 'muragu-jane', honorific: 'LLB', name: 'Muragu Jane', role: 'Manager, Tax', group: 'technical', order: 3 },
  { slug: 'maxwell-kiritu', honorific: 'CPA', name: 'Maxwell Kiritu', role: 'Manager, Advisory Services', group: 'technical', order: 4 },
  { slug: 'moses-njagi', honorific: 'CPA', name: 'Moses Njagi', role: 'Manager, Sacco Audits', group: 'technical', order: 5 },
  { slug: 'domminick-nzuki', honorific: 'CPA', name: 'Domminick Nzuki', role: 'Manager, Corporates Audit', group: 'technical', order: 6 },
  { slug: 'emmanuel-kyalo', honorific: 'CPA', name: 'Emmanuel Kyalo', role: 'Manager, Not-for-Profit Audit', group: 'technical', order: 7 },
  { slug: 'alfred-indeche', honorific: 'CPA', name: 'Alfred Indeche', role: 'Audit Senior', group: 'technical', order: 8 },
  // Our people
  { slug: 'maryann-kiara', honorific: 'CPA', name: 'Maryann Kiara', role: 'Senior, Financial Institutions Audit', group: 'people', order: 1 },
  { slug: 'leonard-keya', name: 'Leonard Keya', role: 'Senior, Compliance & Employment Taxes', group: 'people', order: 2 },
  { slug: 'pauline-muthoni', name: 'Pauline Muthoni', role: 'Senior, HR Consultant', group: 'people', order: 3 },
  { slug: 'sarah-gitu', name: 'Sarah Gitu', role: 'Tax Senior', group: 'people', order: 4 },
  { slug: 'latifah-aziz', name: 'Latifah Aziz', role: 'Client Experience Executive', group: 'people', order: 5 },
  { slug: 'micah-mogaka', name: 'Micah Mogaka', role: 'Business Development Executive', group: 'people', order: 6 },
] as const

const servicesData = [
  {
    title: 'Audit & Assurance', order: 1, leads: ['wilberforce-amugune', 'abraham-kiptum'],
    summary: 'Independent audits that go beyond compliance, strengthening governance and giving boards and stakeholders confidence in the numbers.',
    offerings: [
      ['Statutory audit', 'Independent opinions on financial statements under IFRS and local regulation.'],
      ['Internal audit', 'Outsourced and co-sourced internal audit that tests controls and improves processes.'],
      ['Forensic audit', 'Investigations into fraud, irregularities and disputes, with evidence that stands up.'],
      ['Systems audit', 'Reviews of IT controls, ERP systems and data integrity.'],
      ['Independent business reviews', 'Objective assessments of performance, risk and viability.'],
    ],
    body: [
      'Our Audit and Assurance services go beyond compliance. We deliver insights that enhance transparency, strengthen governance and support confident decision-making.',
      'We audit corporates, financial institutions, SACCOs, NGOs and public bodies, tailoring our approach to each sector’s regulatory demands.',
      { h: 2, text: 'How we work' },
      'Every engagement starts with understanding your business, your risks and the people who rely on your financial statements. We plan the audit around the areas that matter most, test controls and balances with a mix of data analytics and professional judgement, and keep management informed throughout so there are no surprises at sign-off.',
      'You receive an independent opinion and a clear management letter that ranks findings by risk and sets out practical recommendations, not a list of generic observations.',
      { h: 2, text: 'Who we audit' },
      { ul: ['Companies reporting under IFRS and IFRS for SMEs', 'SACCOs regulated by SASRA, and micro-lenders', 'Pension and retirement benefit schemes', 'NGOs, foundations and donor-funded projects', 'Schools, hospitals and faith-based organisations', 'Public institutions and state corporations'] },
    ],
  },
  {
    title: 'Tax, Advisory & Compliance', order: 2, leads: ['muragu-jane', 'noah-ndakala'],
    summary: 'Clear, practical tax advice that keeps you compliant with KRA and URA, manages risk and finds value in a fast-changing tax landscape.',
    offerings: [
      ['Tax reviews & health checks', 'Find exposures and opportunities before the tax authority does.'],
      ['Tax exemptions', 'Applications and support for exemptions and incentives.'],
      ['Tax audit representation', 'Representation in KRA and URA audits, objections and appeals.'],
      ['Transfer pricing', 'Policies, documentation and benchmarking for related-party transactions.'],
      ['Tax planning', 'Structuring that is efficient, compliant and defensible.'],
      ['Tax training', 'Practical sessions that keep finance teams up to date with each Finance Act.'],
    ],
    body: [
      'We help organisations navigate the complex world of taxation, compliance and strategic decision-making with confidence and clarity.',
      'From monthly compliance to disputes with the tax authority, our team combines technical depth with practical experience of how the rules are applied.',
      { h: 2, text: 'Domestic and cross-border' },
      'Our tax specialists handle domestic obligations in Kenya and Uganda as well as cross-border planning, so your structure meets local law and international standards. Each Finance Act brings new rules, and we translate them into what they mean for your business before the deadlines arrive.',
      { h: 2, text: 'What a tax health check covers' },
      { ul: ['Corporation tax, PAYE and withholding tax computations', 'VAT and excise returns, including eTIMS invoicing', 'Transfer pricing policies and documentation', 'Statutory deductions: housing levy, SHIF and NSSF', 'Open audits, objections and outstanding assessments', 'Exposure ranking with a clear plan to fix each item'] },
    ],
  },
  {
    title: 'IT & Advisory Services', order: 3, leads: ['maxwell-kiritu', 'noah-ndakala'],
    summary: 'Strategic guidance on risk, transactions and growth, so leaders can make confident decisions in a complex environment.',
    offerings: [
      ['Risk management', 'Enterprise risk frameworks, assessments and board reporting.'],
      ['Due diligence', 'Financial, tax and operational due diligence for investors and acquirers.'],
      ['Mergers & acquisitions', 'Support from target screening to completion.'],
      ['Business valuation', 'Independent valuations for transactions, reporting and disputes.'],
      ['Strategic planning', 'Facilitated strategy development and implementation roadmaps.'],
    ],
    body: [
      'We provide strategic guidance that helps organisations navigate complex business challenges and achieve sustainable growth.',
      { h: 2, text: 'Risk, technology and transactions' },
      'Boards and leadership teams call on us when the stakes are high: before an acquisition, when entering a new market, when systems change or when risk needs to be understood and reported clearly. We combine financial, tax and IT expertise so the advice reflects the whole picture.',
      { ul: ['Enterprise risk management frameworks and risk registers', 'IT general controls, cybersecurity and data protection reviews', 'Financial and tax due diligence for investors', 'Independent business valuations', 'Strategy facilitation and implementation roadmaps'] },
    ],
  },
  {
    title: 'Consulting Services', order: 4, leads: ['linnet-idagiza', 'pauline-muthoni'],
    summary: 'Outsourced finance and people solutions that let you focus on running the business.',
    offerings: [
      ['Payroll', 'Accurate, compliant payroll processing and statutory returns.'],
      ['Accounting & bookkeeping', 'Reliable books and management accounts, monthly or quarterly.'],
      ['HR outsourcing', 'HR policies, administration and advisory on demand.'],
      ['Recruitment', 'Finding and assessing the right people for key roles.'],
      ['Organisational development', 'Structures, job design and performance systems that support growth.'],
    ],
    body: [
      'We partner with clients to deliver strategic, operational and organisational solutions that drive performance and long-term success.',
      { h: 2, text: 'Finance and people, handled' },
      'Growing organisations often need senior finance and HR capability before they can justify a full-time team. We step in as that team: keeping the books, running payroll, filing statutory returns and building the HR policies and structures that let you scale with confidence.',
      'Clients tell us that monthly reports and cash-flow forecasts give them clarity on where money is earned and spent, so they can redirect resources early.',
      { ul: ['Monthly management accounts and cash-flow forecasts', 'Payroll with PAYE, SHIF, NSSF and housing levy filings', 'HR policies, contracts and employee handbooks', 'Recruitment and assessment for key roles', 'Organisation design, job evaluation and performance systems'] },
    ],
  },
] as const

export const sectors = [
  { title: 'Corporate & Trading Organisations', order: 1, summary: 'Businesses of every size, from family enterprises to multinationals.', clients: ['Manufacturing & processing', 'Building & construction', 'Oil & gas', 'Hospitality', 'Professional services firms', 'Transport & logistics', 'Retail & distribution'] },
  { title: 'Public Benefit Organisations', order: 2, summary: 'Donor-funded and member-based organisations that need accountability they can show.', clients: ['Local & international NGOs', 'Associations', 'Membership clubs', 'Missionary hospitals & schools', 'Faith-based organisations', 'Charitable trusts & foundations'] },
  { title: 'Financial Institutions', order: 3, summary: 'Regulated institutions where governance and risk management are critical.', clients: ['Savings & credit co-operatives (SACCOs)', 'Micro-lenders & microfinance', 'Investment companies', 'Insurance companies', 'Pension funds', 'Banks'] },
  { title: 'Public Sector', order: 4, summary: 'Government bodies delivering services and managing public funds.', clients: ['Government institutions', 'State-owned companies', 'Parastatals', 'Public learning institutions', 'Public hospitals'] },
]


export const approach = [
  { title: 'Understand', text: 'We start by learning how your organisation works, what worries your board and what success looks like for you.' },
  { title: 'Plan', text: 'We agree the scope, timelines and team up front, with a fixed point of contact and no surprises on fees.' },
  { title: 'Deliver', text: 'Our multidisciplinary team does the work, keeping you informed and raising issues as soon as they appear.' },
  { title: 'Advise', text: 'You receive clear findings and practical recommendations, and we stay on hand to help you act on them.' },
]

export const testimonials = [
  {
    quote: 'Working with Ndakala has greatly changed how we make business decisions. The monthly financial reports and cash-flow forecasts give us clarity: we can see exactly where we are spending and earning, spot underperforming areas early and plan growth more strategically.',
    organisation: 'Accounting & reporting client',
  },
  {
    quote: 'Ndakala Advisory is an under-one-roof boutique consultancy that we find easy to work with. Their multidisciplinary team across tax, legal, finance and audit helped us turn around our activities and processes. Definitely more than an ordinary audit firm.',
    organisation: 'Advisory client',
  },
  {
    quote: 'Engaging Ndakala for our tax health check and transfer pricing was a turning point. Their team took the time to understand our operations, and the advice went beyond compliance to help us manage risk and streamline our processes.',
    organisation: 'Tax health check & transfer pricing client',
  },
]

export const faqs = [
  { question: 'What industries do you serve?', answer: 'We work with financial institutions and SACCOs, manufacturing, real estate, non-profits, education, healthcare and public institutions, and we adapt our approach to any industry.' },
  { question: 'What type of clients do you work with?', answer: 'Our clients range from start-ups and small businesses to large corporations, NGOs and government bodies. Our services scale to each client’s size and needs.' },
  { question: 'What makes Ndakala Advisory different?', answer: 'We combine responsive, high-quality advice with strong technical skills and a client-first approach. One multidisciplinary team covers audit, tax, legal and advisory, so you get joined-up answers.' },
  { question: 'Do you provide both local and international tax support?', answer: 'Yes. Our tax specialists handle domestic obligations in Kenya and Uganda as well as cross-border planning, and as a Praxity member firm we can draw on partner firms in more than 110 countries.' },
  { question: 'How do you ensure quality and compliance in your work?', answer: 'Our work follows international professional standards, with partner review and ongoing quality checks for accuracy, integrity and compliance with local and international rules.' },
  { question: 'How do you protect confidential information?', answer: 'Client information is handled under strict confidentiality and data-protection procedures, on secure systems with access limited to the engagement team.' },
  { question: 'How can your services help my business grow?', answer: 'Beyond compliance, we identify risks, improve efficiency and highlight growth opportunities, then give you practical guidance to act on them.' },
]

export const forums = [
  { name: 'Tax Breakfast Forum', summary: 'Morning briefings where our tax team and invited speakers unpack the latest Finance Act and KRA changes with finance leaders and business owners.' },
  { name: 'Compliance Forum', summary: 'A gathering of finance, audit and compliance professionals to discuss regulation, governance and practical compliance challenges.' },
]

// ---------------------------------------------------------------------------

export type Block = string | { h: 2 | 3; text: string } | { ul: readonly string[] }
export type PersonGroup = 'board' | 'partners' | 'technical' | 'people'
export type Person = {
  slug: string
  name: string
  honorific?: string
  role: string
  credentials?: string
  group: PersonGroup
  order: number
  office?: string
  bio?: readonly string[]
  photo: string
}

export const people: Person[] = peopleData.map((p) => ({ ...p, photo: `/people/${p.slug}.webp` }))
export const personBySlug = (slug: string) => people.find((p) => p.slug === slug)

const serviceSlug = (title: string) =>
  title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export type Service = {
  slug: string
  title: string
  summary: string
  offerings: readonly (readonly [string, string])[]
  body: readonly Block[]
  leads: Person[]
}

export const services: Service[] = servicesData.map((s) => ({
  slug: serviceSlug(s.title),
  title: s.title,
  summary: s.summary,
  offerings: s.offerings,
  body: s.body,
  leads: s.leads.map((l) => personBySlug(l)).filter((p): p is Person => Boolean(p)),
}))

export const site = {
  hero: {
    eyebrow: 'Audit · Tax · Advisory · Consulting',
    headline: 'Elevating business.',
    accent: 'Empowering people.',
    intro:
      'Through transparent guidance, we help organisations identify risks, unlock opportunities and empower their teams to drive meaningful growth, in Kenya, Uganda and across Africa.',
  },
  stats: [
    { value: '300+', label: 'Clients served' },
    { value: '60+', label: 'Professionals' },
    { value: '150+', label: 'Years of combined experience' },
    { value: '110+', label: 'Countries through Praxity' },
  ],
  about: {
    headline: 'Trusted advisers to organisations across East Africa',
    intro:
      'Ndakala Advisory LLP is a leading African Challenger Professional Services Firm providing Audit, Tax, Advisory, Risk, Transaction & Business Transformation Solutions to ambitious organizations across East Africa and beyond.',
    story: [
      'Our goal is to empower organisations through strategic collaborations that drive innovation and achieve transformative results. We build strong partnerships with clients, using our collective expertise to deliver tailored solutions that enhance performance, mitigate risks and unlock new opportunities.',
      'We aim to be a catalyst for our clients’ success and growth in a dynamic and evolving business landscape. We proudly serve a diverse and growing portfolio of more than 300 clients across industries, reflecting the trust that local and international organisations place in our expertise.',
      'Our team of more than 60 professionals assists individuals, private companies and public institutions. As an independent member firm of Praxity Global Alliance, which brings together 79 independent firms with 508 offices in 83 countries, we combine global reach with a deep understanding of the East African business landscape.',
    ],
    // From the firm's new strategic plan.
    vision: 'To be a premier Africa’s most trusted and respected business advisory firm, creating enduring value for clients, people and society.',
    mission: 'To provide transformative advisory services that drive sustainable growth through multi disciplinary professionals.',
    values: [
      { title: 'Diversity', text: 'We value the strength that comes from diverse perspectives, bringing together professionals from different backgrounds and sectors to deliver well-rounded, innovative solutions.' },
      { title: 'Integrity', text: 'We act with integrity and transparency in every engagement, providing candid advice and guiding our clients toward the best possible outcomes.' },
      { title: 'Collaboration', text: 'We believe great solutions are built together fostering teamwork within our firm and with clients, and deploying cross-functional teams for high-impact solutions.' },
      { title: 'Excellence', text: 'With our expertise, we help you transform your investments to stand out and thrive by leveraging Critical Factors for a Sustainable Competitive Advantage.' },
      { title: 'Elevate', text: 'We inspire growth, innovation, and transformation in organizations and communities.' },
    ],
  },
  whyTitle: 'Why organisations choose Ndakala',
  reasons: [
    { title: 'Proven expertise', text: 'More than 150 years of combined experience in audit, tax and legal advisory, bringing practical insight and a cross-disciplinary view.' },
    { title: 'Tailored solutions', text: 'No one-size-fits-all. Every client gets an approach designed for its business, regulatory and industry needs.' },
    { title: 'Beyond compliance', text: 'We address governance, risk, ESG and emerging regulation so your business can grow responsibly and sustainably.' },
    { title: 'Trusted partners', text: 'Long-standing relationships with regulators, boards and enterprise networks make our advice proactive and credible.' },
    { title: 'Client-centric service', text: 'Clarity, responsiveness and actionable insight, so you can make confident decisions quickly.' },
  ],
  approachTitle: 'A clear process, from first call to final report',
  praxity: {
    title: 'An independent member of Praxity Global Alliance',
    text: 'Ndakala Advisory is an independent member firm of Praxity, the top-ranked global alliance of independent accounting firms. Membership gives our clients access to trusted expertise wherever they do business.',
    logo: '/brand/praxity-member.png',
    stats: [
      { value: '508', label: 'Offices' },
      { value: '79', label: 'Firms' },
      { value: '83', label: 'Countries' },
      { value: '89,000+', label: 'Expert people' },
      { value: '110+', label: 'Countries worldwide' },
      { value: '19', label: 'Years of shared expertise' },
    ],
  },
  offices: [
    { country: 'Kenya', city: 'Nairobi', address: '246A Owashika Road, off Isaac Gathanju Road, Lavington, Nairobi', phone: '+254 792 605 909', email: 'info@ndakalaadvisory.co.ke' },
    { country: 'Uganda', city: 'Kampala', address: 'Arie Towers, 2nd Floor, Mackinnon Road, Kampala', phone: '+256 703 422 949', email: 'uganda@ndakalandpartners.co.ug' },
  ],
  whatsapp: '254792605909',
  email: 'info@ndakalaadvisory.co.ke',
  /** Add links here, e.g. linkedin: 'https://…' */
  social: {} as Record<string, string>,
}

export type Logo = { slug: string; name: string; kind: 'client' | 'partner'; src: string }
export const logos: Logo[] = (
[{"kind": "client", "slug": "office-of-the-auditor-general", "name": "Office of the Auditor-General"}, {"kind": "client", "slug": "zuri-health", "name": "Zuri Health"}, {"kind": "client", "slug": "gertrude-s-children-s-hospital", "name": "Gertrude's Children's Hospital"}, {"kind": "client", "slug": "kilimall", "name": "Kilimall"}, {"kind": "client", "slug": "andbeyond", "name": "&Beyond"}, {"kind": "client", "slug": "speedaf-express", "name": "Speedaf Express"}, {"kind": "client", "slug": "voltalia", "name": "Voltalia"}, {"kind": "client", "slug": "bristol-park-hospital", "name": "Bristol Park Hospital"}, {"kind": "client", "slug": "kenya-property-developers-association", "name": "Kenya Property Developers Association"}, {"kind": "client", "slug": "kpc-retirement-benefits-scheme", "name": "KPC Retirement Benefits Scheme"}, {"kind": "client", "slug": "enwealth", "name": "Enwealth"}, {"kind": "client", "slug": "verity", "name": "Verity"}, {"kind": "client", "slug": "avic-international", "name": "AVIC International"}, {"kind": "client", "slug": "btn", "name": "BTN"}, {"kind": "client", "slug": "gobeba", "name": "Gobeba"}, {"kind": "client", "slug": "boma", "name": "BOMA"}, {"kind": "client", "slug": "balloon-safaris", "name": "Balloon Safaris"}, {"kind": "client", "slug": "international-french-school-of-nairobi", "name": "International French School of Nairobi"}, {"kind": "client", "slug": "youth-alive-kenya", "name": "Youth Alive! Kenya"}, {"kind": "client", "slug": "kituo-cha-sheria", "name": "Kituo Cha Sheria"}, {"kind": "client", "slug": "act-act-change-transform", "name": "Act! (Act Change Transform)"}, {"kind": "client", "slug": "tembo-sacco", "name": "Tembo Sacco"}, {"kind": "client", "slug": "chai-sacco", "name": "Chai Sacco"}, {"kind": "client", "slug": "yetu-sacco", "name": "Yetu Sacco"}, {"kind": "client", "slug": "mns-risk-and-insurance-brokers", "name": "MNS Risk & Insurance Brokers"}, {"kind": "client", "slug": "bloom-insurance-brokers", "name": "Bloom Insurance Brokers"}, {"kind": "client", "slug": "mycredit", "name": "MyCredit"}, {"kind": "client", "slug": "gateway-logistics", "name": "Gateway Logistics"}, {"kind": "client", "slug": "amriya", "name": "Amriya"}, {"kind": "client", "slug": "romo-house", "name": "Romo House"}, {"kind": "client", "slug": "far-east-cable", "name": "Far East Cable"}, {"kind": "client", "slug": "gulsan", "name": "Gulsan"}, {"kind": "client", "slug": "west-china-cement", "name": "West China Cement"}, {"kind": "client", "slug": "ibtci", "name": "IBTCI"}, {"kind": "client", "slug": "chanzi", "name": "Chanzi"}, {"kind": "client", "slug": "gsm-retail-kenya", "name": "GSM Retail Kenya"}, {"kind": "client", "slug": "cerapack", "name": "Cerapack"}, {"kind": "client", "slug": "sky-brite", "name": "Sky-Brite"}, {"kind": "client", "slug": "delve-training", "name": "Delve Training"}, {"kind": "client", "slug": "innovi", "name": "Innovi"}, {"kind": "client", "slug": "sustainet-group", "name": "Sustainet Group"}, {"kind": "client", "slug": "gtc-nairobi", "name": "GTC Nairobi"}, {"kind": "client", "slug": "the-bull", "name": "The Bull"}, {"kind": "client", "slug": "kaburus", "name": "Kaburus"}, {"kind": "client", "slug": "fep", "name": "FEP"}, {"kind": "client", "slug": "ics-sp", "name": "ICS SP"}, {"kind": "client", "slug": "vambeco", "name": "Vambeco"}, {"kind": "client", "slug": "hydromatics", "name": "Hydromatics"}, {"kind": "client", "slug": "timber-treatment-international", "name": "Timber Treatment International"}, {"kind": "client", "slug": "di-lorenzo", "name": "Di Lorenzo"}, {"kind": "client", "slug": "sphc", "name": "SPHC"}, {"kind": "client", "slug": "kpa-pension-scheme", "name": "KPA Pension Scheme"}, {"kind": "partner", "slug": "kenya-revenue-authority", "name": "Kenya Revenue Authority"}, {"kind": "partner", "slug": "icpak", "name": "ICPAK"}, {"kind": "partner", "slug": "cpa-uganda", "name": "CPA Uganda"}, {"kind": "partner", "slug": "institute-of-internal-auditors-kenya", "name": "Institute of Internal Auditors Kenya"}, {"kind": "partner", "slug": "institute-of-certified-secretaries", "name": "Institute of Certified Secretaries"}, {"kind": "partner", "slug": "institute-of-human-resource-management", "name": "Institute of Human Resource Management"}, {"kind": "partner", "slug": "un-global-compact-network-kenya", "name": "UN Global Compact Network Kenya"}, {"kind": "partner", "slug": "capital-markets-authority", "name": "Capital Markets Authority"}, {"kind": "partner", "slug": "insurance-regulatory-authority", "name": "Insurance Regulatory Authority"}, {"kind": "partner", "slug": "retirement-benefits-authority", "name": "Retirement Benefits Authority"}, {"kind": "partner", "slug": "sasra", "name": "SASRA"}, {"kind": "partner", "slug": "financial-reporting-centre", "name": "Financial Reporting Centre"}, {"kind": "partner", "slug": "ministry-of-co-operatives-and-msme-development", "name": "Ministry of Co-operatives and MSME Development"}, {"kind": "partner", "slug": "nita", "name": "NITA"}, {"kind": "partner", "slug": "association-of-turnaround-and-insolvency-kenya", "name": "Association of Turnaround & Insolvency Kenya"}, {"kind": "partner", "slug": "unicorn-registrars", "name": "Unicorn Registrars"}, {"kind": "partner", "slug": "silverlake", "name": "Silverlake"}, {"kind": "partner", "slug": "wingubox", "name": "Wingubox"}, {"kind": "partner", "slug": "tally", "name": "Tally"}] as { slug: string; name: string; kind: 'client' | 'partner' }[]
).map((l) => ({ ...l, src: `/logos/${l.slug}.png` }))
