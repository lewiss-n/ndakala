'use client'
import { useRef, useState } from 'react'
import { imageUrl } from '@/lib/urls'
import { uploadPhoto } from './upload'

/** One photo: tap to choose, see it straight away, remove or replace it. */
export function CoverPhoto({ name = 'cover', initial, hint }: { name?: string; initial?: string | null; hint?: string }) {
  const [file, setFile] = useState(initial || '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const input = useRef<HTMLInputElement>(null)

  async function pick(f?: File) {
    if (!f) return
    setBusy(true)
    setError('')
    try {
      setFile((await uploadPhoto(f)).filename)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <input type="hidden" name={name} value={file} />
      {file ? (
        <div className="cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageUrl(file, 'sm')} alt="" />
          <div className="cover__actions">
            <button type="button" className="btn btn--small" onClick={() => input.current?.click()} disabled={busy}>{busy ? 'Uploading…' : 'Change photo'}</button>
            <button type="button" className="btn btn--small btn--quiet" onClick={() => setFile('')}>Remove</button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className={`dropzone${busy ? ' is-busy' : ''}`}
          onClick={() => input.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            pick(e.dataTransfer.files[0])
          }}
          disabled={busy}
        >
          <span className="dropzone__plus">+</span>
          <b>{busy ? 'Uploading photo…' : 'Add a photo'}</b>
          <span className="muted">{hint || 'Tap to choose, or drag a photo here'}</span>
        </button>
      )}
      {error && <p className="error">{error}</p>}
      <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { pick(e.target.files?.[0]); e.target.value = '' }} />
    </div>
  )
}
