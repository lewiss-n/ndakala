'use client'
import { useActionState } from 'react'
import { passwordAction } from '../../actions'
import { Field } from '../_c/Field'

export function PasswordForm() {
  const [state, action, pending] = useActionState(passwordAction, undefined)
  const fe = state?.fieldErrors ?? {}
  return (
    <form action={action} className="card stack" style={{ maxWidth: 520 }}>
      {state?.ok && <p className="alert alert--good">{state.ok}</p>}
      <Field label="Current password" htmlFor="current" error={fe.current}>
        <input id="current" name="current" type="password" className="field" autoComplete="current-password" required />
      </Field>
      <Field label="New password" htmlFor="next" error={fe.next} hint="At least 10 characters. A short sentence is easy to remember.">
        <input id="next" name="next" type="password" className="field" autoComplete="new-password" required />
      </Field>
      <Field label="New password again" htmlFor="confirm" error={fe.confirm}>
        <input id="confirm" name="confirm" type="password" className="field" autoComplete="new-password" required />
      </Field>
      <button className="btn btn--primary" disabled={pending}>{pending ? 'Saving…' : 'Change password'}</button>
    </form>
  )
}
