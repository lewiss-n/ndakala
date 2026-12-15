import Link from 'next/link'
import type { ReactNode } from 'react'

export function PageHead({ title, sub, action, back }: { title: string; sub?: ReactNode; action?: ReactNode; back?: { href: string; label: string } }) {
  return (
    <header className="head">
      <div>
        {back && <Link href={back.href} className="back">← {back.label}</Link>}
        <h1 className="title">{title}</h1>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {action}
    </header>
  )
}

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => <section className={`card ${className}`}>{children}</section>

export const Flash = ({ children }: { children: ReactNode }) => <p className="alert alert--good" role="status">{children}</p>

export function Empty({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="card empty">
      <p className="title-sm">{title}</p>
      <p className="muted">{text}</p>
      {action}
    </div>
  )
}

export function Status({ live, label }: { live: boolean; label?: string }) {
  return <span className={`pill ${live ? 'pill--live' : 'pill--draft'}`}>{label ?? (live ? 'On the website' : 'Draft (hidden)')}</span>
}

export const Pill = ({ tone = 'plain', children }: { tone?: 'new' | 'good' | 'bad' | 'plain' | 'live'; children: ReactNode }) => <span className={`pill pill--${tone}`}>{children}</span>
