import type { Metadata } from 'next'
import { PageHero } from '@/components/site/Blocks'

export const metadata: Metadata = { title: 'Privacy notice' }

/* Review with the firm before launch. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy notice" lead="How Ndakala Advisory LLP handles the personal data you share through this website." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap wrap--narrow prose">
          <p>Ndakala Advisory LLP (“we”) is committed to protecting your personal data in line with the Data Protection Act, 2019 of Kenya and the Data Protection and Privacy Act, 2019 of Uganda.</p>
          <h2>What we collect</h2>
          <p>We collect the information you choose to give us through this website: your name, email address, phone number, organisation and message when you contact us; your CV and application details when you apply for a role; your registration details when you sign up for a training; and your email address when you subscribe to updates.</p>
          <h2>How we use it</h2>
          <ul>
            <li>To respond to your enquiry and provide the services you ask about.</li>
            <li>To assess job applications and contact candidates.</li>
            <li>To manage training registrations and send joining details.</li>
            <li>To send insights and event invitations if you have subscribed. You can unsubscribe at any time.</li>
          </ul>
          <h2>Who can see it</h2>
          <p>Your information is stored securely and is only accessible to authorised members of our team. We do not sell your data. We may share it with our Uganda affiliate or with Praxity member firms only where needed to serve you.</p>
          <h2>How long we keep it</h2>
          <p>We keep enquiries and registrations for as long as needed to serve you, and unsuccessful job applications for up to 12 months unless you ask us to delete them sooner.</p>
          <h2>Your rights</h2>
          <p>You may ask to see, correct or delete the personal data we hold about you, or object to how we use it, by emailing <a href="mailto:info@ndakalaadvisory.co.ke">info@ndakalaadvisory.co.ke</a>.</p>
          <h2>Cookies</h2>
          <p>This website only uses cookies that are needed for it to work. We do not use advertising cookies.</p>
        </div>
      </section>
    </>
  )
}
