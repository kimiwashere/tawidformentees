import { ChoiceList } from '../components'
import { schoolChoices, useOnboarding } from '../data/onboarding'
import { OnboardingStep } from './OnboardingStep'

export function School() {
  const { school, set } = useOnboarding()
  return (
    <OnboardingStep
      back="/onboarding/role"
      next="/onboarding/region"
      step={2}
      total={3}
      title="I am a student at…"
      intro="Pick the school type on your residence card."
    >
      <ChoiceList name="school" label="I am a student at…" choices={schoolChoices} value={school} onChange={(school) => set({ school })} />
    </OnboardingStep>
  )
}
