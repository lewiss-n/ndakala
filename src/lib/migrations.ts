/**
 * Database tables, as an ordered list of migrations.
 * Never edit a migration that has shipped: add a new one at the end instead.
 */
export const MIGRATIONS: { id: string; sql: string }[] = [
  {
    id: '001_initial',
    sql: `
CREATE TABLE settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE rate_limits (
  key      TEXT PRIMARY KEY,
  count    INTEGER NOT NULL,
  reset_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE articles (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  excerpt      TEXT NOT NULL DEFAULT '',
  body         TEXT NOT NULL DEFAULT '',
  cover        TEXT,
  category     TEXT NOT NULL DEFAULT 'advisory',
  author       TEXT NOT NULL DEFAULT '',
  published    BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX articles_live_idx ON articles (published, published_at DESC);

CREATE TABLE trainings (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  kind         TEXT NOT NULL DEFAULT 'Training',
  summary      TEXT NOT NULL DEFAULT '',
  body         TEXT NOT NULL DEFAULT '',
  starts_at    TIMESTAMPTZ NOT NULL,
  ends_at      TIMESTAMPTZ,
  format       TEXT NOT NULL DEFAULT 'In person',
  venue        TEXT NOT NULL DEFAULT '',
  fee          INTEGER NOT NULL DEFAULT 0,
  cpd_points   INTEGER,
  seats        INTEGER,
  cover        TEXT,
  booking_open BOOLEAN NOT NULL DEFAULT TRUE,
  published    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX trainings_when_idx ON trainings (published, starts_at);

CREATE TABLE bookings (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  training_id  INTEGER NOT NULL REFERENCES trainings (id) ON DELETE CASCADE,
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  phone        TEXT NOT NULL DEFAULT '',
  organisation TEXT NOT NULL DEFAULT '',
  people       INTEGER NOT NULL DEFAULT 1 CHECK (people BETWEEN 1 AND 50),
  notes        TEXT NOT NULL DEFAULT '',
  status       TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'confirmed', 'cancelled')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX bookings_training_idx ON bookings (training_id, created_at DESC);

CREATE TABLE jobs (
  id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  department  TEXT NOT NULL DEFAULT '',
  location    TEXT NOT NULL DEFAULT 'Nairobi',
  job_type    TEXT NOT NULL DEFAULT 'Full-time',
  summary     TEXT NOT NULL DEFAULT '',
  body        TEXT NOT NULL DEFAULT '',
  closes_on   DATE NOT NULL,
  published   BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE applications (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  job_id     INTEGER NOT NULL REFERENCES jobs (id) ON DELETE CASCADE,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT NOT NULL DEFAULT '',
  linkedin   TEXT NOT NULL DEFAULT '',
  note       TEXT NOT NULL DEFAULT '',
  cv_file    TEXT NOT NULL,
  cv_name    TEXT NOT NULL DEFAULT 'CV',
  status     TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'shortlisted', 'not-suitable')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX applications_job_idx ON applications (job_id, created_at DESC);

CREATE TABLE messages (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  phone        TEXT NOT NULL DEFAULT '',
  organisation TEXT NOT NULL DEFAULT '',
  service      TEXT NOT NULL DEFAULT '',
  message      TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'done')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE subscribers (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Event photos copied from the old website (Tax Breakfast Forum, Compliance Forum)
CREATE TABLE gallery (
  id       INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  forum    TEXT NOT NULL,
  filename TEXT NOT NULL,
  sort     INTEGER NOT NULL DEFAULT 0
);
`,
  },
  {
    // The two openings advertised in December 2026, added once. After this they're managed in the
    // admin panel like any other job (editing or deleting them there is kept).
    id: '002_jobs_december_2026',
    sql: `
INSERT INTO jobs (slug, title, department, location, job_type, summary, body, closes_on, published) VALUES
('outsourcing-associate', 'Outsourcing & Client Solutions Associate', 'Outsourcing', 'Nairobi', 'Full-time',
 $job$Ndakala Advisory LLP is seeking a detail-oriented Outsourcing Associate to support the delivery of accounting, payroll, and tax compliance services to clients across diverse sectors.$job$,
 $job$<h2>About the Role</h2><p>Ndakala Advisory LLP is seeking a detail-oriented Outsourcing Associate to support the delivery of accounting, payroll, and tax compliance services to clients across diverse sectors. The successful candidate will help maintain accurate financial records, prepare reports and statutory returns, and build effective client relationships while meeting agreed deadlines and quality standards.</p><h2>Key Responsibilities</h2><ul><li>Deliver accounting, payroll, and tax assignments in line with the Firm’s standards and agreed timelines.</li><li>Support Managers, Directors, and Partners in serving clients across diverse sectors, while maintaining effective client relationships and information flow.</li><li>Maintain clients’ books of accounts and prepare supplier and payroll payment schedules, monthly management accounts, and annual financial statements in accordance with IFRS and local regulations.</li><li>Perform monthly bank, customer, supplier, and general ledger reconciliations.</li><li>Prepare, file, and review monthly VAT, withholding tax, and payroll statutory returns.</li><li>Monitor engagement progress against deadlines, budgets, and key performance indicators, providing regular status updates and maintaining accurate documentation.</li><li>Keep up to date with technical and regulatory developments and contribute practical, value-added solutions to client needs.</li><li>Take ownership of assigned engagements, uphold the Firm’s quality and professional standards, and contribute to continuous learning and teamwork.</li></ul><h2>Key Qualifications and Experience Requirements</h2><ol><li>Bachelor’s degree in Accounting, Commerce, Finance, or a related field.</li><li>Full CPA-K Qualification.</li><li>2–3 years of experience in accounting and outsourcing services, with demonstrated experience in bookkeeping, financial reporting, reconciliations, payroll, and tax compliance.</li><li>Good understanding of Kenyan tax regulations, including income tax and VAT, and knowledge of at least one accounting application.</li><li>Experience working in a complex, fast-paced environment and contribute as a collaborative team member.</li><li>Strong written and verbal communication, numeracy, reporting, presentation, analytical, coordination, and planning skills.</li></ol><h2>Application Process:</h2><p>Interested candidates who meet the above requirements are invited to submit their applications, including <strong>a detailed CV, a cover letter, and copies of their academic certificates (bachelor’s degree and any other relevant qualifications) and professional certificates (CPA Certification)</strong> to, <a href="mailto:info@ndakalaadvisory.co.ke">info@ndakalaadvisory.co.ke</a> by <strong>18th December 2026</strong>. Please indicate <em>“<strong>Outsourcing Associate</strong>”</em> in the subject line of your application.</p><p><em>Ndakala Advisory LLP is an equal opportunity employer. All qualified applicants will receive consideration for employment without regard to race, color, religion, gender, age, disability, marital status, or any other protected characteristic.</em></p>$job$,
 '2026-12-18', TRUE),
('tax-senior', 'Tax Senior', 'Tax', 'Nairobi', 'Full-time',
 $job$Ndakala Advisory LLP is seeking a technically proficient Tax Senior to manage tax compliance and advisory engagements and build trusted client relationships.$job$,
 $job$<h2>About the Role</h2><p>Ndakala Advisory LLP is seeking a technically proficient Tax Senior to manage tax compliance and advisory engagements and build trusted client relationships. This role is suited to a tax professional ready to take greater ownership of client engagements, work through varied tax challenges and contribute to the development of colleagues and the tax practice.</p><h2>Key Responsibilities</h2><ul><li>Plan and manage tax engagements with clients and engagement leaders.</li><li>Review tax computations, returns, reconciliations, technical memoranda, and other client deliverables.</li><li>Provide practical advice on corporate income tax, VAT, and other relevant tax obligations.</li><li>Research complex tax questions and explain the implications of tax positions, risks, and legislative changes to clients.</li><li>Support clients with tax authority queries, audits, and disputes, including coordinating evidence and preparing responses.</li><li>Identify tax risks and opportunities and recommend appropriate courses of action.</li><li>Coordinate with colleagues and specialists on engagements involving multiple tax areas or jurisdictions.</li><li>Monitor engagement progress, deadlines, and budgets, and help maintain strong quality and documentation standards.</li><li>Coach junior colleagues and review their work.</li><li>Contribute to proposals and identify opportunities to meet clients’ additional needs.</li></ul><h2>Key Qualifications and Experience Requirements</h2><ol><li>Bachelor’s degree in Commerce, Finance or related field.</li><li>Full CPA-K Qualification and be a member of ICPAK</li><li>3-5 years of experience in tax advisory, with proven track record in tax compliance and advisory.</li><li>Sound research, analytical, and problem-solving skills, with the ability to communicate technical issues clearly.</li><li>A collaborative approach and commitment to professional standards, accuracy, and high-quality client service.</li><li>The confidence to manage client relationships, competing deadlines, and multiple engagements.</li></ol><h2>Application Process:</h2><p>Interested candidates who meet the above requirements are invited to submit their applications, including <strong>a detailed CV, a cover letter, and copies of their academic certificates (bachelor’s degree and any other relevant qualifications) and professional certificates (CPA and ICPAK membership)</strong> to, <a href="mailto:info@ndakalaadvisory.co.ke">info@ndakalaadvisory.co.ke</a> by <strong>18th December 2026</strong>. Please indicate <em>“<strong>Tax Senior</strong>”</em> in the subject line of your application.</p><p><em>Ndakala Advisory LLP is an equal opportunity employer. All qualified applicants will receive consideration for employment without regard to race, color, religion, gender, age, disability, marital status, or any other protected characteristic.</em></p>$job$,
 '2026-12-18', TRUE)
ON CONFLICT (slug) DO NOTHING;
`,
  },
  {
    id: '003_featured_insight',
    sql: `
ALTER TABLE articles ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT FALSE;
INSERT INTO articles (slug, title, excerpt, body, category, author, published, published_at, featured) VALUES
('2027-the-year-kra-arrives-already-knowing-your-numbers', '2027: the year KRA arrives already knowing your numbers',
 $art$The tax amnesty closes on 31 December 2026, and from January KRA starts pre-filling returns from eTIMS, PAYE, withholding tax and customs data. Here is what changes, and what to do in the next few weeks.$art$,
 $art$<p>For most of Kenya’s tax history, the tax return has been the taxpayer’s story. You declared your income, KRA accepted it or audited it, and disagreements were argued out months or years later. That model is ending. From 1 January 2027, KRA will start sending taxpayers returns that are already filled in from data it holds, and the question will no longer be what you declare, but whether you can explain the difference between what you declare and what KRA already knows.</p> <p>At the same time, the tax amnesty that waives penalties and interest on old debts closes on 31 December 2026. Together, these two dates make the next few weeks the most important window Kenyan businesses have had in years to put their tax affairs in order.</p> <h2>1. The amnesty closes on 31 December 2026</h2> <p>The Finance Act 2026 reintroduced a tax amnesty through section 37E of the Tax Procedures Act. Under it, penalties, interest and fines on tax liabilities for periods up to 31 December 2025 are waived, provided the <strong>principal tax</strong> is paid in full by <strong>31 December 2026</strong>. The window opened on 1 July 2026.</p> <p>Three points are often missed:</p> <ul> <li><strong>The principal is not waived.</strong> Only the penalties and interest go. If the principal tax is not fully paid by 31 December, the relief is lost.</li> <li><strong>Old gaps can be regularised now.</strong> Where returns for those periods were not filed or were understated, filing and paying the principal before the deadline means the penalties and interest fall away.</li> <li><strong>After the deadline, the pre-filled return will surface many of these gaps automatically</strong>, at which point the full penalties and interest apply.</li> </ul> <p>Before 31 December, every business should pull its iTax ledger, reconcile it against its own records and decide which balances to settle under the amnesty.</p> <h2>2. From 2027, KRA fills in the return first</h2> <p>The Finance Act 2026 amended section 75 of the Tax Procedures Act to allow the Commissioner to issue pre-populated returns. KRA has said that pre-filled data will be issued from <strong>1 January 2027</strong>. The return will draw on information KRA already holds, including:</p> <ul> <li>sales and purchases invoiced through <strong>eTIMS</strong>;</li> <li>employment income and deductions reported through <strong>PAYE</strong> returns;</li> <li><strong>withholding tax</strong> certificates issued by your customers;</li> <li><strong>customs</strong> data on imports and exports.</li> </ul> <p>The taxpayer confirms the return or amends it. Amendments are allowed, but each one is a visible difference between your numbers and KRA’s, and a difference you will need to support with evidence. A business whose own records disagree with its eTIMS invoices, its customers’ withholding tax certificates or its customs entries will find those disagreements flagged before an auditor ever calls.</p> <p>The new filing timelines also change. From 1 January 2027, individuals file by the end of the fourth month after the year end, that is <strong>30 April</strong> rather than 30 June. Companies keep the six-month deadline after their financial year end.</p> <h2>3. KRA has been matching your data since January 2026</h2> <p>Pre-filled returns are the next step in something that has been building for two years.</p> <ul> <li><strong>Since 1 January 2024</strong>, an expense is not deductible for income tax unless it is supported by an eTIMS invoice (section 16(1)(c) of the Income Tax Act, introduced by the Finance Act 2023). Purchases from suppliers who are not on eTIMS are effectively taxed twice.</li> <li><strong>Since 1 January 2026</strong>, iTax validates income tax returns for 2025 against eTIMS, withholding tax and customs data. Returns that disagree are rejected or flagged.</li> <li><strong>Since 1 September 2026</strong>, importers must hold the export declaration from the country of origin for goods they import and keep it for five years.</li> </ul> <p>If your 2025 return has already met these checks, you have a preview of what 2027 will look like.</p> <h2>4. eTIMS penalties are real, and so is the waiver for system errors</h2> <p>Under section 86 of the Tax Procedures Act, failing to issue an electronic tax invoice attracts a penalty, after KRA has issued a notice, of the higher of <strong>5% of the tax due</strong> or <strong>KES 100,000 for a company</strong> (KES 10,000 for an individual). These amounts add up quickly when the failure runs across months of invoices.</p> <p>Where the failure is caused by a genuine system problem, the Commissioner can waive penalties and interest under section 89, up to KES 2 million. That waiver depends on evidence. Businesses should keep screenshots, support tickets and correspondence each time eTIMS or their integration fails.</p> <h2>5. Other Finance Act 2026 changes worth checking</h2> <ul> <li>Card interchange and merchant fees are now treated as management or professional fees, so withholding tax applies.</li> <li>Withholding tax now applies at 20% on winnings and 1.5% on scrap.</li> <li>Labour-outsourcing costs passed on to clients are treated as disbursements for VAT.</li> <li>The period for claiming VAT relief on bad debts is extended from two to three years.</li> </ul> <h2>What to do before 31 December 2026</h2> <ol> <li><strong>Reconcile your iTax ledger</strong> against your books and identify every outstanding principal balance.</li> <li><strong>Decide what to settle under the amnesty</strong> and pay the principal before the deadline.</li> <li><strong>Reconcile eTIMS sales and purchases</strong> for 2026 against your general ledger, and follow up suppliers who are not issuing eTIMS invoices.</li> <li><strong>Collect withholding tax certificates</strong> from your customers and compare them with your revenue.</li> <li><strong>Match your import records</strong> to customs entries and keep the export declarations from origin.</li> <li><strong>Check payroll</strong>: PAYE, SHIF, NSSF and housing levy returns should agree with the payroll and the financial statements.</li> <li><strong>Keep evidence of system failures</strong> for any eTIMS gaps you may need to explain.</li> </ol> <h2>How Ndakala Advisory can help</h2> <p>Our tax team runs <strong>tax health checks</strong> that reconcile iTax, eTIMS, withholding tax, PAYE and customs data against your books, rank the exposures and set out what to settle under the amnesty. We prepare and review returns, deal with KRA on your behalf in audits and objections, and train finance teams on the changes in each Finance Act. Speak to us before 31 December to make the most of the amnesty window.</p> <h3>Sources</h3> <ul> <li>Kenya Revenue Authority: Tax amnesty and iTax enhancement notices, 2026</li> <li>Finance Act 2026, assented to on 23 June 2026; Tax Procedures Act, sections 37E, 75, 86 and 89</li> <li>Income Tax Act, section 16(1)(c), as amended by the Finance Act 2023</li> <li>EY, PwC and KPMG Kenya tax alerts on the Finance Act 2026 and iTax validation</li> </ul> <p><em>This article is general information, not tax advice for your circumstances. Speak to our tax team before acting on it.</em></p>$art$,
 'tax', 'Ndakala Advisory Tax team', TRUE, '2026-12-21 09:00:00+03', TRUE)
ON CONFLICT (slug) DO NOTHING;
`,
  },
  {
    id: '004_insight_highlights',
    sql: `
UPDATE articles SET cover = '/images/insights/tax-2027.webp' WHERE slug = '2027-the-year-kra-arrives-already-knowing-your-numbers' AND cover IS NULL;
INSERT INTO articles (slug, title, excerpt, body, cover, category, author, published, published_at, featured) VALUES
('kenya-economic-outlook-2027-growth-holds-inflation-tests-the-ceiling', 'Kenya’s economy into 2027: growth holds, inflation tests the ceiling',
 $art$CBK held its rate at 8.75% in December as inflation rose to 7.6%, just above target, while growth is projected to pick up to 5.3% in 2027. What the latest figures mean for your budgets, pricing and financing.$art$,
 $art$<p>Kenya goes into 2027 with an economy that is growing steadily but facing renewed price pressure. At its final meeting of 2026 on 9 December, the Central Bank of Kenya’s Monetary Policy Committee held the Central Bank Rate at <strong>8.75%</strong>, even though inflation had just moved above the upper end of the government’s target range. Here is what the latest figures say, and what they mean for the budgets, pricing and financing decisions our clients are making now.</p> <h2>The headline numbers</h2> <table><thead><tr><th>Indicator</th><th>Latest</th><th>What it tells us</th></tr></thead><tbody> <tr><td>Central Bank Rate</td><td>8.75% (held, 9 December 2026)</td><td>The cost of credit is not falling further for now</td></tr> <tr><td>Overall inflation</td><td>7.6% in November, up from 7.3% in October</td><td>Just above the 7.5% upper limit of the 2.5–7.5% target range</td></tr> <tr><td>Core inflation</td><td>4.6%</td><td>Underlying price pressure is still moderate</td></tr> <tr><td>Non-core inflation (food and energy)</td><td>15.5%</td><td>Vegetables and energy are driving prices up</td></tr> <tr><td>GDP growth</td><td>5.1% in the first half of 2026</td><td>CBK projects 5.0% for 2026 and 5.3% for 2027, up from 4.6% in 2025</td></tr> <tr><td>Private sector credit growth</td><td>10.6% in November</td><td>Banks are lending more, up from 9.5% in October</td></tr> <tr><td>Bank non-performing loans</td><td>13.8% of loans in November</td><td>Improving, from 14.5% in August and 17.6% a year earlier</td></tr> <tr><td>Average lending rate</td><td>14.3%</td><td>Still a real cost for borrowers</td></tr> <tr><td>Foreign exchange reserves</td><td>USD 13.6 billion, 5.34 months of imports</td><td>A strong buffer for the shilling</td></tr> <tr><td>Current account deficit</td><td>3.4% of GDP (12 months to October)</td><td>Widening as imports grow, projected at 3.5% in 2026 and 2027</td></tr> </tbody></table> <p><em>Source: Central Bank of Kenya, Monetary Policy Committee press release, 9 December 2026.</em></p> <h2>Why inflation has picked up</h2> <p>The rise is coming from supply, not from an overheating economy. Non-core inflation, which covers food and energy, reached 15.5%, driven by vegetable prices and energy. The conflict in the Middle East pushed up global energy prices during the year, and although oil prices have eased since their October spike, the effect is still working through transport, power and production costs. Core inflation, which strips out food and energy, stayed at a moderate 4.6%.</p> <p>That is why the Monetary Policy Committee chose to hold rates rather than raise them. It judged that the current stance is enough to bring inflation back into range, and said it will watch oil prices and any second-round effects on wages and other prices closely.</p> <h2>Growth remains solid</h2> <p>The economy grew by an average of 5.1% in the first half of 2026, supported by industry and services, and CBK expects growth of 5.0% for the full year and 5.3% in 2027. Credit to the private sector is growing faster and the share of bad loans in the banking system is falling, both signs that businesses are borrowing to invest and that balance sheets are healthier than a year ago.</p> <p>Globally, growth is expected to slow to 3.1% in 2026 before recovering to 3.4% in 2027. Risks include prolonged geopolitical tensions, uncertainty over trade policy and weather-related shocks.</p> <h2>What it means for your business</h2> <ul> <li><strong>Budget for higher input costs.</strong> Energy, transport and food-related costs are rising faster than general inflation. Budgets for 2027 should use realistic cost assumptions rather than last year’s.</li> <li><strong>Do not plan on cheaper borrowing yet.</strong> With rates on hold and average lending rates above 14%, financing plans should assume today’s cost of credit.</li> <li><strong>Watch your margins.</strong> Where costs rise faster than prices, review pricing, contracts with escalation clauses and supplier terms now.</li> <li><strong>Expect fiscal pressure.</strong> CBK noted the government’s plan for fiscal consolidation to reduce debt vulnerabilities. That usually means continued focus on tax collection and compliance, reinforced by KRA’s pre-filled returns from January 2027.</li> <li><strong>Stress-test your cash flow.</strong> A strong reserve position supports the shilling, but businesses with foreign currency costs or debt should still model the impact of exchange rate and interest rate changes.</li> <li><strong>Lenders and SACCOs:</strong> improving non-performing loan ratios are welcome, but credit risk models and provisions under IFRS 9 should reflect higher living costs for borrowers.</li> </ul> <h2>What to watch in 2027</h2> <p>The next Monetary Policy Committee meeting is in February 2027. Key things to watch are whether food and energy prices ease and bring inflation back below 7.5%, oil prices, the implementation of the 2026/27 budget and the government’s fiscal consolidation, and the Finance Bill 2027, which will set the tax measures for the following financial year.</p> <h2>How we can help</h2> <p>Our advisory team helps clients build budgets and forecasts on realistic assumptions, stress-test cash flow and financing, and plan for tax changes. Talk to us about preparing your 2027 plans.</p> <h3>Sources</h3> <ul> <li>Central Bank of Kenya: Monetary Policy Committee press release and background data, December 2026</li> <li>Central Bank of Kenya: Monetary Policy Statement, June 2026</li> </ul> <p><em>This article is general information based on published figures. It is not financial advice for your circumstances.</em></p>$art$,
 '/images/insights/economy-2027.webp', 'economy', 'Ndakala Advisory Advisory team', TRUE, '2026-12-21 08:00:00+03', TRUE),
('six-regulatory-changes-from-2026-to-act-on-in-2027', 'Six regulatory changes from 2026 your board should act on in 2027',
 $art$From NGOs becoming Public Benefit Organisations to new licensing for every non-bank lender, tighter SACCO rules and higher bank capital, the changes that matter for the sectors we serve.$art$,
 $art$<p>2026 was a busy year for regulation in Kenya. Several long-awaited frameworks took effect, and others are close behind. Some apply directly to the sectors we serve; others change the environment our clients do business in. Here are six changes boards and finance teams should have on their agenda for 2027.</p> <h2>1. NGOs become Public Benefit Organisations</h2> <p>The Public Benefits Organizations Regulations, 2026 were gazetted on 18 March 2026 (Legal Notice 43). They bring the Public Benefit Organizations Act, 2013 fully into operation and replace the NGO Coordination Regulations of 1992, ending the old NGO regime after more than three decades.</p> <ul> <li><strong>Transition:</strong> organisations registered under the repealed NGO Act must complete the transition process with the PBO Regulatory Authority. The deadline was extended by a year, to <strong>13 May 2027</strong>.</li> <li><strong>Documents:</strong> transition filings include a constitution aligned with the PBO Act, board resolutions and governance particulars.</li> <li><strong>Ongoing notifications:</strong> changes to registration particulars, such as officials, constitution, bank arrangements or address, must be notified to the Authority, generally within 60 days.</li> <li><strong>Business activities:</strong> PBOs may now carry out income-generating activities to support their purpose, which has tax and accounting implications.</li> </ul> <p><strong>What to do:</strong> review your constitution and governance structure now, prepare the transition filing, and make sure your accounts, audit and tax position reflect any business activities.</p> <h2>2. Tighter rules for SACCOs</h2> <p>The SACCO sector has been through a year of reform aimed at restoring confidence and protecting members’ deposits. Rules announced in 2026 require anyone registering a new SACCO to show a physical office with at least one employee, the Ministry directed SASRA and the Commissioner of Co-operatives to tighten oversight of audited accounts, and SASRA issued guidelines in November 2026 requiring stricter background checks and due diligence on SACCO employees. During the year, a number of SACCOs were barred from paying dividends because they had not complied with SASRA’s rules.</p> <p><strong>What to do:</strong> SACCO boards should expect closer scrutiny of their audited accounts, prudential returns, loan books and governance. Check compliance with SASRA’s requirements well before the 2027 audit.</p> <h2>3. All non-bank lenders now need CBK licensing</h2> <p>The Central Bank of Kenya (Non-Deposit Taking Credit Providers) Regulations, 2026 were gazetted as Legal Notice 191 on 29 September 2026. They extend CBK oversight beyond digital lenders to all businesses that lend their own money without taking deposits and are not regulated under another law, and revoke the 2022 digital credit rules.</p> <ul> <li>The annual fee for a licensed lender rises to KES 500,000, from KES 20,000, with a KES 1 million penalty for paying late.</li> <li>Customers must give separate, express consent for the use of their data.</li> <li>Negative credit bureau listings require 30 days’ notice, and amounts under KES 1,000 cannot be listed.</li> <li>The regulations include rules on the use of artificial intelligence in credit decisions.</li> </ul> <p><strong>What to do:</strong> lenders should confirm whether they need a licence, budget for the fees and update consent, collection and credit assessment processes.</p> <h2>4. Banks must reach KES 5 billion in core capital</h2> <p>Under the Business Laws (Amendment) Act, 2024, commercial banks must hold minimum core capital of KES 5 billion by December 2026, with further increases phased in. Reports in early 2026 indicated that fifteen banks still needed to raise a combined KES 33.6 billion, and CBK ruled out extensions.</p> <p><strong>What to do:</strong> expect mergers, acquisitions and capital injections in the banking sector. Businesses that bank with smaller lenders should keep an eye on changes of ownership and on their facility terms.</p> <h2>5. Large power users can buy directly from producers</h2> <p>The Energy (Electricity Market, Bulk Supply and Open Access) Regulations, 2026, gazetted on 8 May 2026, allow power producers to sell electricity directly to large consumers, opening the market beyond Kenya Power.</p> <p><strong>What to do:</strong> manufacturers and other businesses with large energy needs should assess whether direct supply agreements could reduce their costs, and how such contracts should be accounted for.</p> <h2>6. Insurance regulation is being reshaped</h2> <p>The Insurance Regulatory Authority has published draft regulations to strengthen supervision, governance and fair treatment of customers, including tighter licensing of insurance intermediaries. Once finalised, they will bring new compliance obligations for insurers, brokers and agents.</p> <p><strong>What to do:</strong> insurers and intermediaries should follow the drafts and prepare governance and compliance arrangements ahead of their adoption.</p> <h2>How we can help</h2> <p>We audit and advise organisations across all four of these sectors: public benefit organisations, SACCOs and financial institutions, corporates and the public sector. Speak to us about what these changes mean for your organisation, from PBO transition filings and governance reviews to SACCO compliance checks and lender licensing readiness.</p> <h3>Sources</h3> <ul> <li>Public Benefits Organizations Regulations, 2026 (Legal Notice 43 of 2026), and legal commentary from Bowmans and Cliffe Dekker Hofmeyr</li> <li>Central Bank of Kenya (Non-Deposit Taking Credit Providers) Regulations, 2026 (Legal Notice 191 of 2026)</li> <li>Ministry of Co-operatives and MSME Development and SASRA announcements, 2026</li> <li>Business Laws (Amendment) Act, 2024; ENS Africa, Kenya in Brief, 2026</li> <li>Insurance Regulatory Authority draft regulations; EY tax and regulatory alerts</li> </ul> <p><em>This article is general information, not legal or regulatory advice for your circumstances.</em></p>$art$,
 '/images/insights/sectors-2027.webp', 'sectors', 'Ndakala Advisory', TRUE, '2026-12-21 07:00:00+03', TRUE)
ON CONFLICT (slug) DO NOTHING;
`,
  },
]
