import { PasswordForm } from './PasswordForm'
import { PageHead } from '../ui'

export const metadata = { title: 'Password' }

export default function Settings() {
  return (
    <>
      <PageHead title="Change password" sub="Everyone on the team signs in with this one password." />
      <PasswordForm />
    </>
  )
}
