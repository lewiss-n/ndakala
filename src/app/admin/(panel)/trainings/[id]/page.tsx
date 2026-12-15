import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FORMATS, TRAINING_KINDS, getTraining } from '@/lib/trainings'
import { deleteTrainingAction } from '../../../actions'
import { TrainingForm } from '../../_c/TrainingForm'
import { ConfirmButton } from '../../ConfirmButton'
import { PageHead, Status } from '../../ui'

export const metadata = { title: 'Edit training' }

export default async function EditTraining({ params }: { params: Promise<{ id: string }> }) {
  const t = await getTraining(Number((await params).id))
  if (!t) notFound()
  return (
    <>
      <PageHead
        title="Edit training"
        back={{ href: '/admin/trainings', label: 'Trainings' }}
        sub={<Status live={t.published} />}
        action={<Link className="btn btn--ghost" href={`/admin/trainings/${t.id}/bookings`}>See bookings ({t.booked})</Link>}
      />
      <TrainingForm t={t} kinds={TRAINING_KINDS} formats={FORMATS} />
      <form action={deleteTrainingAction} className="danger">
        <input type="hidden" name="id" value={t.id} />
        <ConfirmButton className="btn btn--danger" message={`Delete this training and all ${t.booked} booking(s)? This can’t be undone.`}>Delete this training</ConfirmButton>
      </form>
    </>
  )
}
