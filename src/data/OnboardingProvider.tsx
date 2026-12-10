import { useState, type ReactNode } from 'react'
import { OnboardingContext, type Profile } from './onboarding'

/** Holds the answers from onboarding (defaults match the design's sample answers). */
export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>({ role: 'student', school: 'specialized', region: 'kanto' })
  return (
    <OnboardingContext.Provider value={{ ...profile, set: (patch) => setProfile((p) => ({ ...p, ...patch })) }}>
      {children}
    </OnboardingContext.Provider>
  )
}

