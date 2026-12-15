import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { isAdmin, passwordConfigured } from '@/lib/auth'
import { LoginForm } from './LoginForm'

export const metadata: Metadata = { title: 'Sign in' }

export default async function LoginPage() {
  if (await isAdmin()) redirect('/admin')
  const configured = await passwordConfigured()
  return (
    <main className="login">
      <div className="login__box">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-white.svg" alt="Ndakala Advisory" className="login__logo" />
        <div className="card login__card">
          <h1 className="title-sm">Website admin</h1>
          <p className="muted">Sign in to post articles, trainings and jobs.</p>
          {configured ? (
            <LoginForm />
          ) : (
            <p className="alert alert--bad">
              No admin password is set yet. Set <code>ADMIN_PASSWORD</code> in the <code>.env</code> file on the server to a password of at least 10 characters (not the example <code>change-me</code>), then restart the website.
            </p>
          )}
        </div>
      </div>
    </main>
  )
}
