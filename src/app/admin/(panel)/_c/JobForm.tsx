'use client'
import { useActionState } from 'react'
import { saveJobAction } from '../../actions'
import { Editor } from './Editor'
import { Field } from './Field'
import { SaveBar } from './SaveBar'
import { useSubmit } from './useSubmit'

type J = { id: number; title: string; department: string; location: string; job_type: string; summary: string; body: string; closes_on: string; published: boolean }

const TEMPLATE = '<h2>About the role</h2><p></p><h2>What you’ll do</h2><ul><li></li></ul><h2>What we’re looking for</h2><ul><li></li></ul>'

export function JobForm({ job, types, departments }: { job?: J; types: string[]; departments: string[] }) {
  const [state, action, pending] = useActionState(saveJobAction, undefined)
  const fe = state?.fieldErrors ?? {}

  return (
    <form onSubmit={useSubmit(action)} className="form">
      {job && <input type="hidden" name="id" value={job.id} />}
      <div className="card stack">
        <Field label="Job title" htmlFor="title" error={fe.title}>
          <input id="title" name="title" className="field field--title" defaultValue={job?.title} placeholder="e.g. Audit Associate" required />
        </Field>
        <div className="grid3">
          <Field label="Team" htmlFor="department">
            <select id="department" name="department" className="field" defaultValue={job?.department ?? ''}>
              <option value="">Not specified</option>
              {departments.map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Type" htmlFor="job_type">
            <select id="job_type" name="job_type" className="field" defaultValue={job?.job_type ?? 'Full-time'}>
              {types.map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Location" htmlFor="location">
            <input id="location" name="location" className="field" defaultValue={job?.location ?? 'Nairobi'} list="locs" />
            <datalist id="locs"><option value="Nairobi" /><option value="Kampala" /><option value="Nairobi or Kampala" /><option value="Remote" /></datalist>
          </Field>
        </div>
        <Field label="Last day to apply" htmlFor="closes_on" error={fe.closes_on} hint="The job comes off the website by itself after this day.">
          <input id="closes_on" name="closes_on" type="date" className="field" style={{ maxWidth: 260 }} defaultValue={job?.closes_on ?? ''} required />
        </Field>
      </div>

      <div className="card stack">
        <Field label="Short summary" htmlFor="summary" hint="One or two sentences shown in the list of jobs.">
          <textarea id="summary" name="summary" className="field" rows={2} defaultValue={job?.summary} maxLength={400} />
        </Field>
        <Field label="Job description" error={fe.body} hint="We’ve started it for you. Replace the headings and fill in the points.">
          <Editor name="body" initial={job?.body || TEMPLATE} invalid={!!fe.body} />
        </Field>
      </div>

      <SaveBar pending={pending} live={job?.published} error={state?.error} publishLabel="Publish job" what="the job" />
    </form>
  )
}
