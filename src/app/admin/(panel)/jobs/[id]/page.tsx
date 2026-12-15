import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DEPARTMENTS, JOB_TYPES, getJob } from '@/lib/jobs'
import { deleteJobAction } from '../../../actions'
import { JobForm } from '../../_c/JobForm'
import { ConfirmButton } from '../../ConfirmButton'
import { PageHead, Status } from '../../ui'

export const metadata = { title: 'Edit job' }

export default async function EditJob({ params }: { params: Promise<{ id: string }> }) {
  const j = await getJob(Number((await params).id))
  if (!j) notFound()
  return (
    <>
      <PageHead
        title="Edit job"
        back={{ href: '/admin/jobs', label: 'Jobs' }}
        sub={<Status live={j.published} />}
        action={<Link className="btn btn--ghost" href={`/admin/jobs/${j.id}/applications`}>See applications ({j.applicants})</Link>}
      />
      <JobForm job={j} types={JOB_TYPES} departments={DEPARTMENTS} />
      <form action={deleteJobAction} className="danger">
        <input type="hidden" name="id" value={j.id} />
        <ConfirmButton className="btn btn--danger" message={`Delete this job and all ${j.applicants} application(s) and CVs? This can’t be undone.`}>Delete this job</ConfirmButton>
      </form>
    </>
  )
}
