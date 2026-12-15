'use client'
import { useActionState, useState } from 'react'
import { applyForJob, bookTraining, sendEnquiry, subscribe, type FormState } from '@/app/(frontend)/actions'

const initial: FormState = { ok: false }

function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Website <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

function Success({ title, text }: { title: string; text?: string }) {
  return (
    <div className="success" role="status">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

function Submit({ pending, label }: { pending: boolean; label: string }) {
  return (
    <div>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? 'Sending…' : label} {!pending && <span className="arrow">→</span>}
      </button>
    </div>
  )
}

export function ContactForm({ services, defaultService }: { services: string[]; defaultService?: string }) {
  const [state, action, pending] = useActionState(sendEnquiry, initial)
  if (state.ok) return <Success title="Message received." text={state.message} />
  return (
    <form action={action} className="form">
      <Honeypot />
      <div className="form__row">
        <div className="field"><label htmlFor="c-name">Full name</label><input id="c-name" name="name" className="input" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="c-org">Organisation <span>(optional)</span></label><input id="c-org" name="organisation" className="input" autoComplete="organization" /></div>
      </div>
      <div className="form__row">
        <div className="field"><label htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" className="input" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="c-phone">Phone <span>(optional)</span></label><input id="c-phone" name="phone" type="tel" className="input" autoComplete="tel" /></div>
      </div>
      <div className="field">
        <label htmlFor="c-service">How can we help?</label>
        <select id="c-service" name="service" className="input" defaultValue={defaultService && services.includes(defaultService) ? defaultService : ''}>
          <option value="" disabled>Choose a service</option>
          {services.map((s) => <option key={s}>{s}</option>)}
          <option>Training or event</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" className="input" required /></div>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <Submit pending={pending} label="Send message" />
    </form>
  )
}

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initial)
  return (
    <div>
      <form action={action} className="newsletter">
        <Honeypot />
        <label htmlFor="nl-email" className="visually-hidden">Email address</label>
        <input id="nl-email" name="email" type="email" required placeholder="Your email address" className="input" disabled={state.ok} />
        <button className="btn" type="submit" disabled={pending || state.ok}>{state.ok ? 'Subscribed' : pending ? '…' : 'Subscribe'}</button>
      </form>
      {(state.message || state.error) && <p className="newsletter-msg" role="status">{state.message || state.error}</p>}
    </div>
  )
}

export function ApplyForm({ jobId }: { jobId: number }) {
  const [state, action, pending] = useActionState(applyForJob, initial)
  const [fileName, setFileName] = useState('')
  const [fileError, setFileError] = useState('')
  const maxMb = Number(process.env.NEXT_PUBLIC_MAX_CV_MB || 8)
  if (state.ok) return <Success title="Application sent." text={state.message} />
  return (
    <form action={action} className="form">
      <Honeypot />
      <input type="hidden" name="job" value={jobId} />
      <div className="form__row">
        <div className="field"><label htmlFor="a-name">Full name</label><input id="a-name" name="name" className="input" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="a-phone">Phone</label><input id="a-phone" name="phone" type="tel" className="input" autoComplete="tel" /></div>
      </div>
      <div className="form__row">
        <div className="field"><label htmlFor="a-email">Email</label><input id="a-email" name="email" type="email" className="input" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="a-li">LinkedIn <span>(optional)</span></label><input id="a-li" name="linkedin" className="input" placeholder="linkedin.com/in/…" /></div>
      </div>
      <div className="field">
        <span style={{ fontSize: 14, fontWeight: 600 }}>CV</span>
        <label className="file">
          <input
            type="file"
            name="cv"
            required
            accept=".pdf,.doc,.docx"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f && f.size > maxMb * 1024 * 1024) {
                e.target.value = ''
                setFileName('')
                setFileError(`That file is larger than ${maxMb} MB. Please attach a smaller copy of your CV.`)
                return
              }
              setFileError('')
              setFileName(f?.name || '')
            }}
          />
          <span><b>{fileName ? 'Change file' : 'Choose a file'}</b> {fileName || `PDF or Word, up to ${maxMb} MB`}</span>
        </label>
        {fileError && <p className="form-error" role="alert">{fileError}</p>}
      </div>
      <div className="field"><label htmlFor="a-note">Cover note <span>(optional)</span></label><textarea id="a-note" name="note" className="input" /></div>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <Submit pending={pending} label="Submit application" />
    </form>
  )
}

export function BookingForm({ trainingId }: { trainingId: number }) {
  const [state, action, pending] = useActionState(bookTraining, initial)
  if (state.ok) return <Success title="Your place is booked." text={state.message} />
  return (
    <form action={action} className="form">
      <Honeypot />
      <input type="hidden" name="training" value={trainingId} />
      <div className="field"><label htmlFor="r-name">Full name</label><input id="r-name" name="name" className="input" required autoComplete="name" /></div>
      <div className="field"><label htmlFor="r-org">Organisation</label><input id="r-org" name="organisation" className="input" autoComplete="organization" /></div>
      <div className="field"><label htmlFor="r-email">Email</label><input id="r-email" name="email" type="email" className="input" required autoComplete="email" /></div>
      <div className="form__row">
        <div className="field"><label htmlFor="r-phone">Phone</label><input id="r-phone" name="phone" type="tel" className="input" autoComplete="tel" /></div>
        <div className="field"><label htmlFor="r-n">Attendees</label><input id="r-n" name="people" type="number" min={1} max={50} defaultValue={1} className="input" /></div>
      </div>
      <div className="field"><label htmlFor="r-notes">Anything we should know? <span>(optional)</span></label><textarea id="r-notes" name="notes" className="input" style={{ minHeight: 90 }} /></div>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <Submit pending={pending} label="Book my place" />
    </form>
  )
}
