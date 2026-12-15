'use client'
import { useActionState, useState } from 'react'
import { loginAction } from '../actions'

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined)
  const [show, setShow] = useState(false)
  return (
    <form action={action} className="stack" style={{ marginTop: 24 }}>
      <div>
        <label htmlFor="password" className="label">Password</label>
        <div className="pw">
          <input id="password" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required autoFocus className="field" />
          <button type="button" className="pw__toggle" onClick={() => setShow((s) => !s)}>{show ? 'Hide' : 'Show'}</button>
        </div>
      </div>
      {state?.error && <p className="error" role="alert">{state.error}</p>}
      <button className="btn btn--primary btn--block" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button>
    </form>
  )
}
