import { ChoiceList } from '../components'
import { regionChoices, useOnboarding } from '../data/onboarding'
import { OnboardingStep } from './OnboardingStep'

export function Region() {
  const { role, region, set } = useOnboarding()
  const isStudent = role === 'student'
  return (
    <OnboardingStep
      back={isStudent ? '/onboarding/school' : '/onboarding/role'}
      next="/onboarding/confirm"
      step={isStudent ? 3 : 2}
      total={isStudent ? 3 : 2}
      title="I am based in…"
      intro="Your region decides which events and communities you see first."
    >
      <ChoiceList name="region" label="I am based in…" choices={regionChoices} value={region} onChange={(region) => set({ region })} />
    </OnboardingStep>
  )
}
