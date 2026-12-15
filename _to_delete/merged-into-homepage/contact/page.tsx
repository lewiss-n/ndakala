import type { Metadata } from 'next'
import { PageHero } from '@/components/site/Blocks'
import { ContactForm } from '@/components/site/Forms'
import { Reveal } from '@/components/site/Reveal'
import { getServices, getSettings } from '@/lib/cms'

export const metadata: Metadata = { title: 'Contact us', description: 'Talk to Ndakala Advisory in Nairobi or Kampala.' }

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()])
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let’s talk about <em>your organisation.</em></>} lead="Tell us what you need and the right partner will get back to you within one working day." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split split--contact">
          <Reveal className="form-card">
            <ContactForm services={services.map((s) => s.title)} />
          </Reveal>
          <aside className="aside offices">
            {(settings.offices || []).map((o) => (
              <div className="office" key={o.id}>
                <span className="eyebrow">{o.country}</span>
                <h3 className="h3" style={{ marginTop: 10 }}>{o.city} office</h3>
                <p style={{ whiteSpace: 'pre-line' }}>{o.address}</p>
                <p>
                  {o.phone && <><a href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a><br /></>}
                  {o.email && <a href={`mailto:${o.email}`}>{o.email}</a>}
                </p>
                {o.mapLink && <p><a className="link" href={o.mapLink} target="_blank" rel="noreferrer">Get directions →</a></p>}
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  )
}
