import type { ReactNode } from 'react'

/** Re-mounts on every page change, so each new page fades in. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>
}
