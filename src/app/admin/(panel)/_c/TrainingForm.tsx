'use client'
import { useActionState } from 'react'
import { saveTrainingAction } from '../../actions'
import { CoverPhoto } from './CoverPhoto'
import { Editor } from './Editor'
import { Field } from './Field'
import { SaveBar } from './SaveBar'
import { useSubmit } from './useSubmit'

type T = { id: number; title: string; kind: string; summary: string; body: string; starts_at: string; ends_at: string | null; format: string; venue: string; fee: number; cpd_points: number | null; seats: number | null; cover: string | null; booking_open: boolean; published: boolean }

const day = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Africa/Nairobi' })
const time = (iso: string) => new Date(iso).toLocaleTimeString('en-GB', { timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit', hour12: false })

export function TrainingForm({ t, kinds, formats }: { t?: T; kinds: string[]; formats: string[] }) {
  const [state, action, pending] = useActionState(saveTrainingAction, undefined)
  const fe = state?.fieldErrors ?? {}
  const multiDay = t?.ends_at && day(t.ends_at) !== day(t.starts_at)

  return (
    <form onSubmit={useSubmit(action)} className="form">
      {t && <input type="hidden" name="id" value={t.id} />}
      <div className="card stack">
        <Field label="Name of the training" htmlFor="title" error={fe.title}>
          <input id="title" name="title" className="field field--title" defaultValue={t?.title} placeholder="e.g. Finance Act 2026 Tax Breakfast" required />
        </Field>
        <Field label="Type" htmlFor="kind">
          <select id="kind" name="kind" className="field" defaultValue={t?.kind ?? 'Training'}>
            {kinds.map((k) => <option key={k}>{k}</option>)}
          </select>
        </Field>
      </div>

      <div className="card">
        <h2 className="title-sm">When</h2>
        <div className="grid3" style={{ marginTop: 16 }}>
          <Field label="Date" htmlFor="date" error={fe.date}>
            <input id="date" name="date" type="date" className="field" defaultValue={t ? day(t.starts_at) : ''} required />
          </Field>
          <Field label="Starts at" htmlFor="start" error={fe.start}>
            <input id="start" name="start" type="time" className="field" defaultValue={t ? time(t.starts_at) : '08:00'} required />
          </Field>
          <Field label="Ends at" htmlFor="end" error={fe.end} optional>
            <input id="end" name="end" type="time" className="field" defaultValue={t?.ends_at ? time(t.ends_at) : ''} />
          </Field>
        </div>
        <details className="more" open={!!multiDay}>
          <summary>Runs over more than one day?</summary>
          <Field label="Last day" htmlFor="end_date" hint="Leave empty for a one-day training.">
            <input id="end_date" name="end_date" type="date" className="field" defaultValue={multiDay && t?.ends_at ? day(t.ends_at) : ''} />
          </Field>
        </details>
      </div>

      <div className="card">
        <h2 className="title-sm">Where</h2>
        <div className="radios" style={{ marginTop: 14 }}>
          {formats.map((f) => (
            <label key={f} className="radio">
              <input type="radio" name="format" value={f} defaultChecked={(t?.format ?? 'In person') === f} /> {f}
            </label>
          ))}
        </div>
        <Field label="Venue or link" htmlFor="venue" optional hint="e.g. Radisson Blu, Upper Hill. For online trainings you can say “Zoom link sent after booking”.">
          <input id="venue" name="venue" className="field" defaultValue={t?.venue} />
        </Field>
      </div>

      <div className="card grid3">
        <Field label="Fee per person (KES)" htmlFor="fee" hint="Put 0 if it’s free.">
          <input id="fee" name="fee" inputMode="numeric" className="field" defaultValue={t?.fee ?? 0} />
        </Field>
        <Field label="CPD points" htmlFor="cpd" error={fe.cpd} optional>
          <input id="cpd" name="cpd" inputMode="numeric" className="field" defaultValue={t?.cpd_points ?? ''} />
        </Field>
        <Field label="Places available" htmlFor="seats" error={fe.seats} optional hint="Booking closes by itself when it’s full.">
          <input id="seats" name="seats" inputMode="numeric" className="field" defaultValue={t?.seats ?? ''} />
        </Field>
      </div>

      <div className="card stack">
        <Field label="Short description" htmlFor="summary" hint="One or two sentences shown in the list of trainings.">
          <textarea id="summary" name="summary" className="field" rows={2} defaultValue={t?.summary} maxLength={400} />
        </Field>
        <Field label="Full details" optional hint="Agenda, speakers, who should attend, what’s included.">
          <Editor name="body" initial={t?.body} placeholder="Describe the training…" />
        </Field>
        <Field label="Photo" optional>
          <CoverPhoto initial={t?.cover} />
        </Field>
        <label className="check">
          <input type="checkbox" name="booking_open" defaultChecked={t ? t.booking_open : true} />
          <span><b>Accept bookings on the website</b><span className="muted">Untick to show the training without a booking form.</span></span>
        </label>
      </div>

      <SaveBar pending={pending} live={t?.published} error={state?.error} publishLabel="Publish training" what="the training" />
    </form>
  )
}
