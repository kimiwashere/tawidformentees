import { ChoiceList } from '../components'
import { roleChoices, useOnboarding } from '../data/onboarding'
import { OnboardingStep } from './OnboardingStep'

export function Role() {
  const { role, set } = useOnboarding()
  const total = role === 'student' ? 3 : 2
  return (
    <OnboardingStep
      back="/"
      next={role === 'student' ? '/onboarding/school' : '/onboarding/region'}
      step={1}
      total={total}
      title="I am a…"
      intro="We’ll match you with people who came to Japan the same way."
    >
      <ChoiceList name="role" label="I am a…" choices={roleChoices} value={role} onChange={(role) => set({ role })} />
    </OnboardingStep>
  )
}
