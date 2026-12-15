import { FORMATS, TRAINING_KINDS } from '@/lib/trainings'
import { TrainingForm } from '../../_c/TrainingForm'
import { PageHead } from '../../ui'

export const metadata = { title: 'New training' }

export default function NewTraining() {
  return (
    <>
      <PageHead title="Add a training" back={{ href: '/admin/trainings', label: 'Trainings' }} />
      <TrainingForm kinds={TRAINING_KINDS} formats={FORMATS} />
    </>
  )
}
