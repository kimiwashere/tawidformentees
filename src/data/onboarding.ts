import { createContext, useContext } from 'react'
import type { Choice } from '../components'

export type Role = 'student' | 'direct' | 'agency'
export type School = 'language' | 'specialized' | 'university'
export type Region = 'kanto' | 'kansai' | 'other'

export const roleChoices: Choice<Role>[] = [
  { value: 'student', icon: 'book', title: 'Student', description: '留学 · on a student visa' },
  { value: 'direct', icon: 'briefcase', title: 'Employee, hired directly', description: 'On a work visa, employed by a Japanese company' },
  { value: 'agency', icon: 'users', title: 'Employee, through an agency', description: 'On a work visa, placed by a recruitment agency' },
]

export const schoolChoices: Choice<School>[] = [
  { value: 'language', icon: 'message', title: 'Language school', description: '日本語学校 · Japanese language school' },
  { value: 'specialized', icon: 'wrench', title: 'Specialized school', description: '専門学校 · Senmon gakkō, vocational' },
  { value: 'university', icon: 'graduation', title: 'College or university', description: '大学 · undergraduate or graduate' },
]

export const regionChoices: Choice<Region>[] = [
  { value: 'kanto', icon: 'pin', title: 'Kanto', description: 'Tokyo, Kanagawa, Saitama, Chiba' },
  { value: 'kansai', icon: 'map', title: 'Kansai', description: 'Osaka, Kyoto, Hyogo, Nara' },
  { value: 'other', icon: 'compass', title: 'Other regions', description: 'Okinawa, Kyushu, Hokkaido and more', disabled: true, badge: 'Soon' },
]

export const roleLabel: Record<Role, string> = { student: 'Student', direct: 'Employee, hired directly', agency: 'Employee, through an agency' }
export const schoolLabel: Record<School, string> = {
  language: 'Language school (日本語学校)',
  specialized: 'Specialized school (専門学校)',
  university: 'College or university (大学)',
}
export const schoolPhrase: Record<School, string> = { language: 'a language school', specialized: 'a specialized school', university: 'a university' }
export const regionLabel: Record<Region, string> = { kanto: 'Kanto', kansai: 'Kansai', other: 'another region' }

export type Profile = { role: Role; school: School; region: Region }
export type OnboardingState = Profile & { set: (patch: Partial<Profile>) => void }

export const OnboardingContext = createContext<OnboardingState | null>(null)

export function useOnboarding() {
  const ctx = useContext(OnboardingContext)
  if (!ctx) throw new Error('useOnboarding must be used inside <OnboardingProvider>')
  return ctx
}

/** "I'm a student at a specialized school, based in Kanto." */
export function describeProfile({ role, school, region }: Profile) {
  const who = role === 'student' ? `a student at ${schoolPhrase[school]}` : `an ${roleLabel[role].toLowerCase()}`
  return `I’m ${who}, based in ${regionLabel[region]}.`
}
