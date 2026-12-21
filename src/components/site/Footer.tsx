import Link from 'next/link'
import { services, site } from '@/content/firm'
import { NewsletterForm } from './Forms'

export function Footer() {
  const s = site.social
  const socials = [
    ['LinkedIn', s.linkedin],
    ['X', s.x],
    ['Facebook', s.facebook],
    ['Instagram', s.instagram],
  ].filter(([, v]) => v) as [string, string][]

  return (
    <footer className="footer on-dark">
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)', gap: 40, alignItems: 'end', marginBottom: 72 }} className="footer__intro">
          <p className="footer__big">
            Insight that keeps you <em>ahead.</em>
          </p>
          <div>
            <p style={{ margin: '0 0 16px' }}>Tax alerts, Finance Act updates and invitations to our events. No spam.</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="footer__top">
          <div>
            <Link href="/" className="footer__logo" aria-label="Ndakala Advisory home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-white.svg" alt="Ndakala Advisory" width={190} height={50} />
            </Link>
            <p style={{ marginTop: 20, fontSize: 15, maxWidth: 320 }}>
              Audit, tax, advisory and consulting for organisations in Kenya, Uganda and across Africa.
            </p>
            <div className="footer__member">
              <span>An Independent Member Firm of</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/praxity-white.png" alt="Praxity Global Alliance" width={136} height={30} />
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {services.map((sv) => (
                <li key={sv.slug}><Link href={`/services/${sv.slug}`}>{sv.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Firm</h4>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/people/advisory-board">Advisory Board</Link></li>
              <li><Link href="/people/partners">Partners</Link></li>
              <li><Link href="/people/senior-management">Senior Management</Link></li>
              <li><Link href="/#sectors">Sectors</Link></li>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/trainings">Trainings & events</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              {site.offices.map((o) => (
                <li key={o.city} style={{ marginBottom: 8 }}>
                  <span style={{ color: '#fff', fontWeight: 600, fontFamily: 'var(--font-display)' }}>{o.city}</span>
                  {o.phone && <><br /><a href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a></>}
                  {o.email && <><br /><a href={`mailto:${o.email}`}>{o.email}</a></>}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Ndakala Advisory LLP. All rights reserved. · <Link href="/privacy">Privacy notice</Link></span>
          {socials.length > 0 && (
            <div className="footer__social">
              {socials.map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
              ))}
            </div>
          )}
        </div>
      </div>
      <style>{`@media (max-width: 900px){.footer__intro{grid-template-columns:1fr !important}}`}</style>
    </footer>
  )
}
