import { DEPARTMENTS, JOB_TYPES } from '@/lib/jobs'
import { JobForm } from '../../_c/JobForm'
import { PageHead } from '../../ui'

export const metadata = { title: 'New job' }

export default function NewJob() {
  return (
    <>
      <PageHead title="Post a job" back={{ href: '/admin/jobs', label: 'Jobs' }} />
      <JobForm types={JOB_TYPES} departments={DEPARTMENTS} />
    </>
  )
}
