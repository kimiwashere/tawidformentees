import type { ReactNode } from 'react'
import { Button, Screen, ScreenContent, StepHeader } from '../components'
import './onboarding.css'

/** Shared layout for the "I am a… / Student at… / Based in…" steps. */
export function OnboardingStep({
  back,
  next,
  step,
  total,
  title,
  intro,
  children,
}: {
  back: string
  next: string
  step: number
  total: number
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <Screen>
      <ScreenContent gap={28} bottom={36} grow>
        <StepHeader back={back} step={step} total={total} />
        <div className="step-intro">
          <h1 className="screen-title screen-title--lg">{title}</h1>
          <p className="t-muted">{intro}</p>
        </div>
        {children}
        <Button to={next} block className="push-end">
          Next
        </Button>
      </ScreenContent>
    </Screen>
  )
}
