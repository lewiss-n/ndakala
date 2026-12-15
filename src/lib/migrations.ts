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
]
