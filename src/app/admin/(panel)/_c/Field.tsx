import type { ReactNode } from 'react'

/** A labelled form field with an optional hint and error. */
export function Field({ label, hint, error, children, htmlFor, optional }: { label: string; hint?: ReactNode; error?: string; children: ReactNode; htmlFor?: string; optional?: boolean }) {
  return (
    <div className={`fld${error ? ' has-error' : ''}`}>
      <label className="label" htmlFor={htmlFor}>
        {label} {optional && <span className="opt">(optional)</span>}
      </label>
      {children}
      {error ? <p className="error">{error}</p> : hint ? <p className="hint">{hint}</p> : null}
    </div>
  )
}
