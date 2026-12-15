'use client'

/** The buttons at the bottom of every form. Publishing puts it on the website; a draft stays hidden. */
export function SaveBar({ pending, live, error, publishLabel = 'Publish', what = 'it' }: { pending: boolean; live?: boolean; error?: string; publishLabel?: string; what?: string }) {
  return (
    <div className="savebar">
      {error && <p className="savebar__error" role="alert">{error}</p>}
      <div className="savebar__row">
        <button name="intent" value="publish" className="btn btn--primary btn--big" disabled={pending}>
          {pending ? 'Saving…' : live ? 'Save changes' : publishLabel}
        </button>
        <button name="intent" value="draft" className="btn btn--ghost btn--big" disabled={pending}>
          {live ? 'Hide from website' : 'Save as draft'}
        </button>
      </div>
      <p className="savebar__note">{live ? `This is on the website now. “Hide from website” takes ${what} down but keeps it here.` : `“${publishLabel}” puts ${what} on the website straight away. A draft stays hidden until you publish.`}</p>
    </div>
  )
}
