'use client'
import { startTransition, type FormEvent } from 'react'

/** Sends a form without React clearing it, so typed text stays put if something needs fixing. Keeps which button was pressed. */
export function useSubmit(action: (fd: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const fd = new FormData(e.currentTarget, submitter)
    startTransition(() => action(fd))
  }
}
