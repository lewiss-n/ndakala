/**
 * The people shown on the website: Advisory Board, Partners, and Directors & Managers (20 at most).
 * Sources: the 2026 company profile, the old website’s profiles and public records.
 * Each person gets a profile page with “at a glance” metrics, focus areas and highlights.
 */

export type PersonGroup = 'board' | 'partners' | 'technical'

export type PersonData = {
  slug: string
  name: string
  honorific?: string
  role: string
  /** Specialism line under the role, e.g. “Audit · Financial institutions”. */
  specialism?: string
  credentials?: string
  group: PersonGroup
  order: number
  office?: string
  /** Big numbers in the “at a glance” boxes. Use only figures the firm has confirmed. */
  metrics?: readonly { value: string; label: string }[]
  /** One line on the card: their capacity and experience. */
  summary?: string
  /** One or two sentences: why clients should care. */
  why?: string
  bio?: readonly string[]
  /** What they have done. */
  highlights?: readonly string[]
  /** What they do at the firm. */
  focus?: readonly string[]
  sectors?: readonly string[]
  education?: readonly string[]
  memberships?: readonly string[]
  languages?: readonly string[]
}

export const peopleData: PersonData[] = [
  // ---------------- Advisory Board ----------------
  {
    slug: 'peter-reinartz', name: 'Peter Reinartz', role: 'Chairman of the Advisory Board', credentials: 'MBA, MBE, BBIT', group: 'board', order: 1,
    summary: 'Former MD of Telkom Kenya, Wananchi (Zuku) and Eaton Towers Kenya; 40+ years leading telecoms and infrastructure businesses.',
    specialism: 'Telecoms, technology & infrastructure · Start-up investment',
    metrics: [
      { value: '40+', label: 'Years in executive leadership, since 1985' },
      { value: '3', label: 'Kenyan companies led as Managing Director' },
      { value: '7', label: 'Impact start-ups backed in East Africa' },
      { value: '4', label: 'Languages: English, French, Dutch, German' },
    ],
    why: 'Peter has run large telecoms and infrastructure businesses in Europe and Kenya and now backs East African start-ups. He brings the perspective of a chief executive and an investor to the firm’s strategy and to the boards it advises.',
    bio: [
      'Peter Reinartz holds a Master of Business Engineering from Brussels University (1984) and an MBA from Louvain University (1991). Since 1985 he has held executive roles with international groups including Philips, UPC and Orange, focusing on telecoms, IT, infrastructure and multi-play services.',
      'In Europe he was Chief Executive of A2000 (UPC) in the Netherlands, TVD Radio Public in Belgium and Slovatel in Slovakia, and Vice President and Country Managing Director of Orange Business Services for Belgium and Luxembourg.',
      'He has lived and worked in Kenya since 2008, as Managing Director and Deputy CEO of Telkom Kenya, where he launched the Orange mobile network; Managing Director and Group COO of Wananchi Group, which launched Zuku; and Managing Director of Eaton Towers Kenya.',
      'Since around 2015 he has focused on impact start-ups through Balozi Services, supporting young East African entrepreneurs in businesses including dukamili, Elewa, iTalanta, Jaza Pengo, Lima Kwanza, Mlo Kwanza and GeneTrans.',
    ],
    highlights: [
      'Launched the Orange mobile network in Kenya as Managing Director of Telkom Kenya',
      'Launched Zuku as Managing Director and Group COO of Wananchi Group',
      'Managing Director of Eaton Towers Kenya',
      'Chief Executive of A2000 (UPC), Netherlands; TVD Radio Public, Belgium; and Slovatel, Slovakia',
      'Non-executive director of Compulynx',
      'Has served on the boards of Azuri Technologies, Kenya Postel Directories and TEAMS',
    ],
    focus: ['Firm strategy and governance', 'Technology and digital transformation', 'Start-up and growth businesses'],
    sectors: ['Telecoms & technology', 'Infrastructure', 'Start-ups & SMEs'],
    education: ['MBA, Louvain University', 'Master of Business Engineering, Brussels University'],
    languages: ['English', 'French', 'Dutch', 'German'],
  },
  {
    slug: 'joseph-mwangi', name: 'Joseph Mwangi', role: 'Member of the Advisory Board', credentials: 'CPAK, MBA, BBA', group: 'board', order: 2,
    summary: 'Head of Trade at a multinational FMCG manufacturer; 20+ years in demand planning, sales and marketing across Eastern Africa.',
    specialism: 'FMCG, trade & commercial strategy · Enterprise development',
    metrics: [
      { value: '20+', label: 'Years in FMCG demand planning, sales and marketing' },
      { value: '1', label: 'Business incubation hub founded' },
    ],
    why: 'Joseph leads trade for a multinational manufacturer across Eastern Africa. He gives the firm a commercial operator’s view of the businesses it serves, and mentors the entrepreneurs who become its clients.',
    bio: [
      'Joseph Mwangi Kamau has more than 20 years of experience in FMCG demand planning, sales and marketing, and is Head of Trade at a multinational manufacturer operating across Eastern Africa.',
      'He consults across manufacturing, real estate and finance, and is a trained mentor and coach to young professionals and business executives. He founded Business Incubation Africa, a hub for coaching and mentoring start-ups.',
    ],
    highlights: [
      'Head of Trade at a multinational FMCG manufacturer operating across Eastern Africa',
      'Founder of Business Incubation Africa, coaching and mentoring start-ups',
      'Trained mentor and coach to young professionals and executives',
    ],
    focus: ['Commercial strategy', 'Market entry and growth', 'Mentoring and enterprise development'],
    sectors: ['Manufacturing & FMCG', 'Real estate', 'Financial services'],
    education: ['MBA, Strategic Management, USIU-Africa', 'Bachelor of Commerce, Finance, USIU-Africa'],
    memberships: ['ICPAK', 'Marketing Society of Kenya'],
  },
  {
    slug: 'caren-wakoli', name: 'Caren Wakoli', role: 'Member of the Advisory Board', credentials: 'BCom Sociology, MA International Studies', group: 'board', order: 3,
    summary: 'Founder of Emerging Leaders Foundation–Africa; 20+ years in leadership development and governance.',
    specialism: 'Leadership, governance & public benefit organisations',
    metrics: [
      { value: '20+', label: 'Years in leadership development and governance' },
      { value: '100', label: 'Most Influential African Women list' },
      { value: '4+', label: 'Boards served on' },
    ],
    why: 'Caren founded and leads one of Africa’s best-known leadership organisations. She brings deep understanding of governance, non-profits and donor relationships, which matter to the many public benefit organisations the firm serves.',
    bio: [
      'Caren Wakoli is the Founder and Executive Director of Emerging Leaders Foundation–Africa, a non-profit dedicated to nurturing ethical, values-driven leaders across the continent. She brings more than two decades of experience in leadership development, governance, democracy and youth empowerment.',
      'She is a renowned leadership coach, transformational trainer, author and social entrepreneur. Her work was recognised by former US President Barack Obama in his Nelson Mandela Annual Lecture in July 2018.',
    ],
    highlights: [
      'Founder and Executive Director of Emerging Leaders Foundation–Africa',
      'Obama Foundation Leader, Eisenhower Global Women Leaders Fellow and Stanford University Fisher Family Fellow',
      'Named among the Top 100 Most Influential African Women and the Top 100 Most Influential Young Africans',
      'Recognised by Barack Obama in the 2018 Nelson Mandela Annual Lecture',
      'First female Vice Chair of the University of Nairobi Students Organisation (SONU)',
      'Board roles including YALI East Africa, Siasa Place and DSW Kenya',
      'Acumen East Africa Fellow; certified leadership coach',
    ],
    focus: ['Governance and board effectiveness', 'Public benefit organisations', 'Leadership and people development'],
    sectors: ['NGOs & foundations', 'Education', 'Youth & civic organisations'],
    education: ['MA, International Studies, University of Nairobi', 'Bachelor’s degree, University of Nairobi'],
  },

  // ---------------- Partners ----------------
  {
    slug: 'noah-ndakala', honorific: 'CPA', name: 'Noah Ndakala', role: 'Managing Partner', credentials: 'CPA, CS, MBA, B.Com, FHRM, CIA', group: 'partners', order: 1,
    summary: 'Founder and Managing Partner; 25+ years in audit, tax and advisory, 20 of them at senior and partner level.',
    specialism: 'Audit, tax & business advisory · Financial services, public sector, PBOs',
    metrics: [
      { value: '25+', label: 'Years in audit, tax and advisory' },
      { value: '20+', label: 'Years at senior and partner level before founding the firm' },
      { value: '200+', label: 'Accountants mentored into the profession' },
      { value: '5', label: 'Professional bodies: ICPAK, ICPAU, ICS, IIA, IHRM' },
    ],
    why: 'Noah founded Ndakala Advisory after two decades at senior and partner level in local and international audit firms. He leads the firm’s largest relationships, signs audit opinions and advises boards on tax, risk and transactions.',
    bio: [
      'CPA Noah Ndakala is the founder and Managing Partner of Ndakala Advisory LLP, with more than 25 years of experience in audit, tax and business advisory. Before founding the firm he spent over 20 years at leading local and international audit firms at senior and partner level.',
      'He advises clients in financial services, real estate, manufacturing, oil and gas, the public sector and public benefit organisations. He led the firm into Praxity Global Alliance, describing the membership as about “genuine, proven value rather than simply providing a global badge”.',
      'Noah is committed to developing the profession. He has mentored more than 200 beginner accountants, and serves on the boards and committees of educational and professional institutions.',
    ],
    highlights: [
      'Founded Ndakala Advisory LLP and led its admission to Praxity Global Alliance',
      'More than 20 years at senior and partner level in local and international audit firms',
      'Chair of the KCA University Alumni Association (2019–2022) and director of the KCA University Foundation representing alumni',
      'Former member of ICPAK’s Practitioners Development Committee',
      'Board member of CITAM Schools and member of the CITAM finance committee',
      'Mentor at Business Incubation Africa',
    ],
    focus: ['Audit and assurance', 'Tax advisory and disputes', 'Transactions and business advisory', 'Board and governance advisory'],
    sectors: ['Financial services', 'Real estate', 'Manufacturing', 'Oil & gas', 'Public sector', 'Public benefit organisations'],
    education: ['MBA, Strategic Management, USIU-Africa', 'Bachelor of Commerce, Finance, USIU-Africa'],
    memberships: ['ICPAK (practising)', 'ICPAU', 'Institute of Certified Secretaries', 'Institute of Internal Auditors', 'Institute of Human Resource Management'],
  },
  {
    slug: 'abraham-kiptum', honorific: 'CPA', name: 'Abraham Kiptum', role: 'Senior Partner', credentials: 'MBA, B.Com, CPAK, IIA K, IOD', group: 'partners', order: 2,
    summary: '30+ years in audit, risk and finance; led financial reporting, ERM and internal audit at PostBank and the Tourism Fund.',
    specialism: 'Internal audit, risk & governance · Financial institutions, public sector',
    metrics: [
      { value: '30+', label: 'Years in audit, risk and finance leadership' },
      { value: 'C-suite', label: 'Led finance, risk and internal audit at PostBank and the Tourism Fund' },
      { value: '3', label: 'Professional bodies: ICPAK, IIA Kenya, Institute of Directors' },
    ],
    why: 'Abraham has sat on the other side of the table, running financial reporting, enterprise risk and internal audit for large public financial institutions. He knows what boards and regulators need, and leads the firm’s internal audit and risk work.',
    bio: [
      'CPA Abraham K. Kiptum brings more than 30 years of experience in audit, tax and business advisory. Before joining Ndakala Advisory he oversaw financial reporting, enterprise risk management and internal audit at institutions including PostBank and the Tourism Fund, leading large teams at C-suite level.',
      'He is a practising member of ICPAK and the Institute of Internal Auditors, and has served on the board of the KCA University Alumni Association and on IIA and ICPAK committees.',
    ],
    highlights: [
      'Oversaw financial reporting, enterprise risk and internal audit at PostBank and the Tourism Fund',
      'Led large finance and audit teams at C-suite level',
      'Served on IIA Kenya and ICPAK committees',
      'Board member of the KCA University Alumni Association',
    ],
    focus: ['Internal audit', 'Enterprise risk management', 'Governance and board advisory', 'Public sector and financial institution audits'],
    sectors: ['Financial institutions', 'Public sector', 'State corporations'],
    education: ['Master’s in Corporate Management', 'Bachelor of Commerce, Finance'],
    memberships: ['ICPAK (practising)', 'Institute of Internal Auditors Kenya', 'Institute of Directors'],
  },
  {
    slug: 'christine-mayengo', honorific: 'CPA', name: 'Christine Mayengo', role: 'Managing Partner, Uganda', credentials: 'CPAK, CPAU, MBA, BCom', group: 'partners', order: 3, office: 'Kampala',
    summary: 'Leads the Uganda practice; 20+ years in audit, receivership and company secretarial work in Kenya and Uganda.',
    specialism: 'Audit, receivership & company secretarial · Kenya and Uganda',
    metrics: [
      { value: '20+', label: 'Years in accounting, audit and receivership' },
      { value: '2', label: 'Countries: qualified in both Kenya and Uganda' },
      { value: 'Senior Manager', label: 'At top audit firms in Kenya and Uganda before partnership' },
    ],
    why: 'Christine leads the firm’s Uganda practice. Qualified in both countries, she gives clients operating across the border one partner who understands both regimes, and brings rare receivership and company secretarial experience.',
    bio: [
      'CPA Christine Mayengo is Managing Partner at Ndakala & Partners LLP, the firm’s Uganda affiliate, with more than 20 years of experience in accounting, company secretarial work, receivership, financial management and audit across Kenya and Uganda.',
      'She rose to Senior Manager at top audit firms in Kenya and Uganda, and serves on the boards of non-profit organisations.',
    ],
    highlights: [
      'Leads Ndakala & Partners LLP in Kampala',
      'Senior Manager at top audit firms in Kenya and Uganda',
      'Experience in receivership, company secretarial and financial management',
      'Board member of non-profit organisations',
    ],
    focus: ['Audit and assurance in Uganda', 'Receivership and restructuring', 'Company secretarial', 'Cross-border clients'],
    sectors: ['Corporates', 'Non-profit organisations', 'Financial institutions'],
    education: ['Bachelor of Commerce, Finance'],
    memberships: ['ICPAU', 'ICPAK'],
  },

  // ---------------- Directors & Managers ----------------
  {
    slug: 'wilberforce-amugune', honorific: 'CPA', name: 'Wilberforce Amugune', role: 'Director, Assurance & Corporate Finance', group: 'technical', order: 1,
    summary: 'Leads assurance and corporate finance: statutory audits, due diligence, valuations and business reviews.',
    specialism: 'Audit, assurance & corporate finance',
    metrics: [{ value: 'CPA', label: 'Certified Public Accountant' }, { value: 'Director', label: 'Leads assurance and corporate finance' }],
    why: 'Wilberforce leads the firm’s audit practice day to day and its corporate finance work: due diligence, valuations and independent business reviews.',
    bio: ['CPA Wilberforce Amugune leads Ndakala Advisory’s assurance and corporate finance work. He oversees the audit teams across sectors, reviews key audit judgements, and leads due diligence, valuation and independent business review engagements.'],
    focus: ['Statutory audit', 'Due diligence', 'Business valuation', 'Independent business reviews'],
    sectors: ['Corporates', 'Financial institutions', 'Public benefit organisations'],
  },
  {
    slug: 'linnet-idagiza', honorific: 'CHRPK', name: 'Linnet Idagiza', role: 'Director, Human Capital / People & Culture', group: 'technical', order: 2,
    summary: 'Certified HR Professional leading the human capital practice: HR advisory, payroll, recruitment and OD.',
    specialism: 'Human capital, HR advisory & organisational development',
    metrics: [{ value: 'CHRP-K', label: 'Certified Human Resource Professional' }, { value: 'Director', label: 'Leads the human capital practice' }],
    why: 'Linnet leads the firm’s people and culture practice, helping clients design structures, pay and performance systems, and HR policies that comply with employment law.',
    bio: ['Linnet Idagiza is a Certified Human Resource Professional (Kenya) and leads Ndakala Advisory’s human capital practice. She advises clients on HR policy, organisation design, recruitment, payroll, salary reviews, succession planning and employee engagement.'],
    focus: ['HR outsourcing and advisory', 'Organisational development', 'Recruitment', 'Payroll', 'Engagement surveys'],
    sectors: ['Corporates', 'Public benefit organisations', 'Financial institutions'],
    memberships: ['Institute of Human Resource Management'],
  },
  {
    slug: 'muragu-jane', honorific: 'LLB', name: 'Muragu Jane', role: 'Manager, Tax', group: 'technical', order: 3,
    summary: 'Lawyer by training managing tax compliance, health checks, transfer pricing and disputes with KRA.',
    specialism: 'Tax compliance, advisory & disputes',
    metrics: [{ value: 'LLB', label: 'Bachelor of Laws' }, { value: 'Manager', label: 'Leads tax engagements' }],
    why: 'Jane combines legal training with tax practice, which matters most when reading new legislation and preparing objections and appeals.',
    bio: ['Muragu Jane manages Ndakala Advisory’s tax engagements, from health checks and compliance to transfer pricing, exemptions and disputes with KRA. Her legal training brings rigour to interpreting each Finance Act and building the case in objections and appeals.'],
    focus: ['Tax health checks', 'Tax compliance and eTIMS', 'Objections and appeals', 'Transfer pricing', 'Finance Act training'],
    sectors: ['Corporates', 'Financial institutions', 'Public benefit organisations'],
  },
  {
    slug: 'maxwell-kiritu', honorific: 'CPA', name: 'Maxwell Kiritu', role: 'Manager, Advisory Services', group: 'technical', order: 4,
    summary: 'Manages advisory engagements in risk, systems audit, financial modelling and feasibility studies.',
    specialism: 'Advisory, IT & financial modelling',
    metrics: [{ value: 'CPA', label: 'Certified Public Accountant' }, { value: 'Manager', label: 'Leads advisory engagements' }],
    why: 'Maxwell manages the firm’s advisory engagements, bringing financial modelling and systems skills to risk, technology and transaction work.',
    bio: ['CPA Maxwell Kiritu manages Ndakala Advisory’s advisory engagements, including risk management, systems audits, business automation, feasibility studies and financial modelling.'],
    focus: ['Risk management', 'Systems audit and IT advisory', 'Financial modelling', 'Feasibility studies'],
    sectors: ['Corporates', 'Financial institutions', 'Public sector'],
  },
  {
    slug: 'moses-njagi', honorific: 'CPA', name: 'Moses Njagi', role: 'Manager, Sacco Audits', group: 'technical', order: 5,
    summary: 'Manages the SACCO audit portfolio, with a focus on loan books, member deposits and SASRA reporting.',
    specialism: 'SACCO & co-operative audits',
    metrics: [{ value: 'CPA', label: 'Certified Public Accountant' }, { value: 'SACCOs', label: 'Dedicated SACCO audit manager' }],
    why: 'Moses specialises in SACCOs, so the firm’s SACCO clients are audited by someone who knows SASRA’s prudential rules and the risks in member lending.',
    bio: ['CPA Moses Njagi manages Ndakala Advisory’s SACCO audit portfolio. He leads audits of deposit-taking and non-deposit-taking SACCOs, with particular focus on loan classification and provisioning, member deposits and SASRA reporting.'],
    focus: ['SACCO statutory audits', 'SASRA regulatory reporting', 'Loan portfolio reviews', 'Co-operative governance'],
    sectors: ['SACCOs', 'Co-operatives', 'Micro-finance'],
  },
  {
    slug: 'domminick-nzuki', honorific: 'CPA', name: 'Domminick Nzuki', role: 'Manager, Corporates Audit', group: 'technical', order: 6,
    summary: 'Manages audits of companies in manufacturing, trading, logistics and services under IFRS.',
    specialism: 'Corporate audits · IFRS reporting',
    metrics: [{ value: 'CPA', label: 'Certified Public Accountant' }, { value: 'Corporates', label: 'Dedicated corporate audit manager' }],
    why: 'Domminick manages audits of the firm’s corporate clients, from family businesses to subsidiaries of international groups.',
    bio: ['CPA Domminick Nzuki manages Ndakala Advisory’s corporate audit portfolio, leading audits of companies in manufacturing, trading, logistics, hospitality and services under IFRS and IFRS for SMEs.'],
    focus: ['Statutory audits of companies', 'IFRS reporting', 'Group audits'],
    sectors: ['Manufacturing', 'Trading & retail', 'Logistics', 'Hospitality'],
  },
  {
    slug: 'emmanuel-kyalo', honorific: 'CPA', name: 'Emmanuel Kyalo', role: 'Manager, Not-for-Profit Audit', group: 'technical', order: 7,
    summary: 'Manages audits of NGOs, foundations and donor-funded projects to funders’ requirements.',
    specialism: 'NGO, donor & project audits',
    metrics: [{ value: 'CPA', label: 'Certified Public Accountant' }, { value: 'NFP', label: 'Dedicated not-for-profit audit manager' }],
    why: 'Emmanuel specialises in not-for-profit organisations, so NGOs and foundations get auditors who understand donor requirements and the PBO Act.',
    bio: ['CPA Emmanuel Kyalo manages Ndakala Advisory’s not-for-profit audit portfolio, leading audits of NGOs, foundations, faith-based organisations and donor-funded projects to funders’ requirements.'],
    focus: ['NGO statutory audits', 'Donor and project audits', 'Grant compliance'],
    sectors: ['NGOs & foundations', 'Faith-based organisations', 'Schools & hospitals'],
  },
  {
    slug: 'alfred-indeche', honorific: 'CPA', name: 'Alfred Indeche', role: 'Audit Senior', group: 'technical', order: 8,
    summary: 'Leads audit fieldwork teams and the day-to-day delivery of audits.',
    specialism: 'Audit & assurance',
    metrics: [{ value: 'CPA', label: 'Certified Public Accountant' }],
    why: 'Alfred leads audit fieldwork teams, managing the day-to-day audit work at clients’ premises.',
    bio: ['CPA Alfred Indeche leads audit fieldwork at Ndakala Advisory, supervising engagement teams and managing the day-to-day delivery of audits.'],
    focus: ['Audit fieldwork', 'Public sector audits'],
    sectors: ['Public sector', 'Corporates'],
  },
]
