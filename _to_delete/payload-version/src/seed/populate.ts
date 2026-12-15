/**
 * Fills the website with Ndakala's content. Safe to run more than once:
 * it only adds what is missing and never overwrites anything an editor has changed.
 *
 * Runs automatically when the production server starts (turn off with AUTO_POPULATE=false),
 * or by hand:  npm run seed   /   docker compose run --rm seed
 */
import fs from 'fs'
import path from 'path'
import type { Payload } from 'payload'
import { approach, faqs, forums, people, sectors, services, testimonials } from './data'
import { rich } from './lexical'
import logos from './logos.json'
import { importWordPress, wpGallery } from './wordpress'

/** Bump when new content steps are added below. */
const LATEST = 2

const ctx = { disableRevalidate: true }

export type PopulateOptions = {
  assetsDir?: string
  /** Old WordPress site to copy articles and event photos from. Empty string turns the import off. */
  wordpressUrl?: string
  revalidateUrl?: string
}

let running: Promise<void> | null = null

/** Runs the content steps once per process, however many times it is called. */
export function populateOnce(payload: Payload, opts: PopulateOptions = {}) {
  running ??= populate(payload, opts).catch((err) => {
    payload.logger.error({ err }, 'Filling in website content did not finish. It will try again on the next restart.')
  })
  return running
}

async function populate(payload: Payload, opts: PopulateOptions) {
  const assets = opts.assetsDir || process.env.SEED_ASSETS_DIR || path.resolve(process.cwd(), 'src/seed/assets')
  const wordpressUrl = opts.wordpressUrl ?? process.env.WORDPRESS_IMPORT_URL ?? 'https://ndakalaadvisory.co.ke'
  const log = (m: string) => payload.logger.info(`[content] ${m}`)

  const settings = await payload.findGlobal({ slug: 'site-settings' })
  let version = settings.contentVersion || 0
  if (version === 0 && (await payload.count({ collection: 'services' })).totalDocs > 0) version = 1
  if (version >= LATEST) return

  await createAdmin(payload, log)

  const fileFor = (rel: string) => {
    const p = path.join(assets, rel)
    return fs.existsSync(p) ? p : undefined
  }

  if (version < 1) {
    log('Adding people, services, sectors and page text…')
    await basics(payload, fileFor, log)
  }

  // ---- Version 2: logos, homepage sections, fuller services, articles and event photos
  log('Adding client and partner logos…')
  await addLogos(payload, fileFor)
  await addHomepageSections(payload, fileFor)
  await refreshUneditedServices(payload)

  let complete = true
  if (wordpressUrl) {
    try {
      log(`Copying articles and event photos from ${wordpressUrl}…`)
      const n = await importWordPress(payload, wordpressUrl, log)
      log(`${n} articles copied.`)
      await addForums(payload, wordpressUrl, log)
    } catch (err) {
      complete = false
      payload.logger.warn({ err }, '[content] Could not reach the old website. Articles will be copied on the next restart.')
    }
  } else {
    await addForums(payload, '', log)
  }

  if (complete) await payload.updateGlobal({ slug: 'site-settings', context: ctx, data: { contentVersion: LATEST } })

  const url = opts.revalidateUrl || process.env.REVALIDATE_URL || `http://127.0.0.1:${process.env.PORT || 3000}`
  try {
    await fetch(`${url}/revalidate`, { method: 'POST', headers: { 'x-revalidate-secret': process.env.PAYLOAD_SECRET || '' } })
  } catch {
    log('Restart the app to show the new content: docker compose restart app')
  }
  log('Website content is ready.')
}

async function createAdmin(payload: Payload, log: (m: string) => void) {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!email || !password) return
  const found = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
  if (found.docs.length) return
  await payload.create({ collection: 'users', data: { email, password, name: 'Website Admin', role: 'admin' } as any })
  log(`Created admin login ${email}`)
}

async function uploadFile(payload: Payload, filePath: string | undefined, alt: string) {
  if (!filePath) return undefined
  const doc = await payload.create({ collection: 'media', data: { alt }, filePath, context: ctx })
  return doc.id as number
}

async function basics(payload: Payload, fileFor: (rel: string) => string | undefined, log: (m: string) => void) {
  const personIds: Record<string, number> = {}
  for (const p of people) {
    const existing = await payload.find({ collection: 'people', where: { slug: { equals: p.slug } }, limit: 1 })
    if (existing.docs[0]) {
      personIds[p.slug] = existing.docs[0].id as number
      continue
    }
    const photo = await uploadFile(payload, fileFor(`people/${p.slug}.jpg`), `Portrait of ${p.name}`)
    const doc = await payload.create({
      collection: 'people',
      context: ctx,
      data: {
        name: p.name,
        honorific: 'honorific' in p ? p.honorific : undefined,
        role: p.role,
        credentials: 'credentials' in p ? p.credentials : undefined,
        group: p.group,
        order: p.order,
        office: 'office' in p ? p.office : 'Nairobi',
        slug: p.slug,
        photo,
        bio: 'bio' in p ? rich(...p.bio) : undefined,
      } as any,
    })
    personIds[p.slug] = doc.id as number
  }

  for (const s of services) {
    const exists = await payload.count({ collection: 'services', where: { title: { equals: s.title } } })
    if (exists.totalDocs) continue
    await payload.create({
      collection: 'services',
      context: ctx,
      data: {
        title: s.title,
        order: s.order,
        summary: s.summary,
        offerings: s.offerings.map(([name, description]) => ({ name, description })),
        content: rich(...s.body),
        leads: s.leads.map((l) => personIds[l]).filter(Boolean),
      } as any,
    })
  }
  for (const s of sectors) {
    const exists = await payload.count({ collection: 'sectors', where: { title: { equals: s.title } } })
    if (exists.totalDocs) continue
    await payload.create({ collection: 'sectors', context: ctx, data: { title: s.title, order: s.order, summary: s.summary, clients: s.clients.map((name) => ({ name })) } as any })
  }

  const city = await uploadFile(payload, fileFor('nairobi.jpg'), 'Nairobi skyline at sunset')

  await payload.updateGlobal({
    slug: 'homepage',
    context: ctx,
    data: {
      _status: 'published',
      eyebrow: 'Audit · Tax · Advisory · Consulting',
      headline: 'Elevating business.',
      headlineAccent: 'Empowering people.',
      intro:
        'Through transparent guidance, we help organisations identify risks, unlock opportunities and empower their teams to drive meaningful growth, in Kenya, Uganda and across Africa.',
      stats: [
        { value: '300+', label: 'Clients served' },
        { value: '60+', label: 'Professionals' },
        { value: '150+', label: 'Years of combined experience' },
        { value: '120+', label: 'Countries through Praxity' },
      ],
      whyTitle: 'Why organisations choose Ndakala',
      reasons: [
        { title: 'Proven expertise', text: 'More than 150 years of combined experience in audit, tax and legal advisory, bringing practical insight and a cross-disciplinary view.' },
        { title: 'Tailored solutions', text: 'No one-size-fits-all. Every client gets an approach designed for its business, regulatory and industry needs.' },
        { title: 'Beyond compliance', text: 'We address governance, risk, ESG and emerging regulation so your business can grow responsibly and sustainably.' },
        { title: 'Trusted partners', text: 'Long-standing relationships with regulators, boards and enterprise networks make our advice proactive and credible.' },
        { title: 'Client-centric service', text: 'Clarity, responsiveness and actionable insight, so you can make confident decisions quickly.' },
      ],
      praxityTitle: 'An independent member of Praxity Global Alliance',
      praxityText:
        'Ndakala Advisory is an independent member firm of Praxity, the top-ranked global alliance of independent accounting firms. Membership gives our clients access to trusted expertise wherever they do business.',
      praxityStats: [
        { value: '90+', label: 'Member firms' },
        { value: '120+', label: 'Countries' },
        { value: '880+', label: 'Offices worldwide' },
      ],
    } as any,
  })

  await payload.updateGlobal({
    slug: 'about',
    context: ctx,
    data: {
      _status: 'published',
      headline: 'Trusted advisers to organisations across East Africa',
      intro:
        'Ndakala Advisory LLP is a professional services firm offering quality, responsive advice in audit, tax, legal and advisory, with offices in Nairobi and Kampala.',
      image: city,
      story: rich(
        'Our goal is to empower organisations through strategic collaborations that drive innovation and achieve transformative results. We build strong partnerships with clients, using our collective expertise to deliver tailored solutions that enhance performance, mitigate risks and unlock new opportunities.',
        'We aim to be a catalyst for our clients’ success and growth in a dynamic and evolving business landscape. We proudly serve a diverse and growing portfolio of more than 300 clients across industries, reflecting the trust that local and international organisations place in our expertise.',
        'Our team of more than 60 professionals assists individuals, private companies and public institutions. As an independent member firm of Praxity Global Alliance, which brings together more than 90 independent firms in over 120 countries, we combine global reach with a deep understanding of the East African business landscape.',
      ),
      vision: 'To be the leading advisory and business transformation firm in Africa.',
      mission:
        'To provide top-notch solutions that enable our clients to transform their businesses through the deployment of seasoned experts with diverse professional skills.',
      values: [
        { title: 'Diversity', text: 'Different backgrounds and perspectives make our advice stronger.' },
        { title: 'Integrity', text: 'We do the right thing, especially when no one is watching.' },
        { title: 'Collaboration', text: 'We work as one team, with each other and with our clients.' },
        { title: 'Excellence', text: 'We hold our work to the highest professional standard.' },
        { title: 'Elevate', text: 'We help our clients and our people rise.' },
      ],
    } as any,
  })

  await payload.updateGlobal({
    slug: 'site-settings',
    context: ctx,
    data: {
      offices: [
        { country: 'Kenya', city: 'Nairobi', address: '246A Owashika Road, off Isaac Gathanju Road, Lavington, Nairobi', phone: '+254 792 605 909', email: 'info@ndakalaadvisory.co.ke' },
        { country: 'Uganda', city: 'Kampala', address: 'Arie Towers, 2nd Floor, Mackinnon Road, Kampala', phone: '+256 703 422 949', email: 'uganda@ndakalandpartners.co.ug' },
      ],
      whatsapp: '254792605909',
      memberships: [{ name: 'Praxity Global Alliance' }, { name: 'ICPAK' }, { name: 'ICPAU' }, { name: 'Institute of Internal Auditors' }, { name: 'UN Global Compact' }],
    } as any,
  })

  log('Adding sample drafts (not published) to show how editing works…')
  await payload.create({
    collection: 'vacancies',
    context: ctx,
    draft: true,
    data: {
      _status: 'draft',
      title: 'Sample vacancy: Audit Associate',
      department: 'Audit & Assurance',
      location: 'Nairobi',
      type: 'Full-time',
      closingDate: new Date(Date.now() + 30 * 864e5).toISOString(),
      summary: 'A draft vacancy to show how posting a job works. Edit or delete it.',
      description: rich({ h: 2, text: 'The role' }, 'Describe the role here.', { h: 2, text: 'Requirements' }, { ul: ['CPA (K) or progress towards it', 'Two years of audit experience'] }),
    } as any,
  })
  const in21 = new Date(Date.now() + 21 * 864e5)
  in21.setHours(7, 30, 0, 0)
  await payload.create({
    collection: 'trainings',
    context: ctx,
    draft: true,
    data: {
      _status: 'draft',
      title: 'Sample training: Finance Act Tax Breakfast',
      category: 'Tax Breakfast',
      startDate: in21.toISOString(),
      format: 'In person',
      venue: 'Nairobi (venue to be confirmed)',
      fee: 15000,
      cpdPoints: 4,
      summary: 'A draft training to show how adding an event works. Edit or delete it.',
      content: rich('Describe the agenda, speakers and who should attend.'),
    } as any,
  })
}

async function addLogos(payload: Payload, fileFor: (rel: string) => string | undefined) {
  let order = 0
  for (const l of logos as { kind: 'client' | 'partner'; slug: string; name: string }[]) {
    order += 1
    const exists = await payload.count({ collection: 'logos', where: { name: { equals: l.name } } })
    if (exists.totalDocs) continue
    const logo = await uploadFile(payload, fileFor(`logos/${l.slug}.png`), `${l.name} logo`)
    if (!logo) continue
    await payload.create({ collection: 'logos', context: ctx, data: { name: l.name, kind: l.kind, logo, order } as any })
  }
}

async function addHomepageSections(payload: Payload, fileFor: (rel: string) => string | undefined) {
  const home = await payload.findGlobal({ slug: 'homepage', draft: false })
  const data: Record<string, unknown> = {}
  if (!home.heroImage) data.heroImage = await uploadFile(payload, fileFor('nairobi.jpg'), 'Nairobi skyline at sunset')
  if (!home.approach?.length) Object.assign(data, { approach, approachTitle: 'A clear process, from first call to final report' })
  if (!home.testimonials?.length) data.testimonials = testimonials
  if (!home.faqs?.length) data.faqs = faqs
  if (Object.keys(data).length) {
    await payload.updateGlobal({ slug: 'homepage', context: ctx, data: { ...data, _status: 'published' } as any })
  }
}

/** Gives the fuller service descriptions to services nobody has edited since they were first added. */
async function refreshUneditedServices(payload: Payload) {
  const { docs } = await payload.find({ collection: 'services', limit: 50, depth: 0 })
  for (const doc of docs) {
    const s = services.find((x) => x.title === doc.title)
    if (!s) continue
    const untouched = Math.abs(new Date(doc.updatedAt).getTime() - new Date(doc.createdAt).getTime()) < 60_000
    if (!untouched) continue
    await payload.update({ collection: 'services', id: doc.id, context: ctx, data: { content: rich(...s.body) } as any })
  }
}

async function addForums(payload: Payload, wordpressUrl: string, log: (m: string) => void) {
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  if (settings.forums?.length) return
  const list = []
  for (const f of forums) {
    const photos = wordpressUrl ? await wpGallery(payload, wordpressUrl, f.slug, f.name, 9) : []
    log(`${f.name}: ${photos.length} photos`)
    list.push({ name: f.name, summary: f.summary, photos })
  }
  await payload.updateGlobal({ slug: 'site-settings', context: ctx, data: { forums: list } as any })
}
