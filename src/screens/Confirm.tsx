import { Link } from 'react-router-dom'
import { Button, InfoList, Screen, ScreenContent, StepHeader, type InfoRow } from '../components'
import { describeProfile, regionLabel, roleLabel, schoolLabel, useOnboarding } from '../data/onboarding'
import './onboarding.css'

export function Confirm() {
  const profile = useOnboarding()
  const edit = (to: string, what: string) => (
    <Link to={to} className="info-list__action" aria-label={`Edit ${what}`}>
      Edit
    </Link>
  )

  const rows: InfoRow[] = [{ icon: 'book', label: 'I am a', primary: roleLabel[profile.role], action: edit('/onboarding/role', 'role') }]
  if (profile.role === 'student') {
    rows.push({ icon: 'graduation', label: 'Studying at', primary: schoolLabel[profile.school], action: edit('/onboarding/school', 'school') })
  }
  rows.push({ icon: 'pin', label: 'Based in', primary: regionLabel[profile.region], action: edit('/onboarding/region', 'region') })

  return (
    <Screen>
      <ScreenContent gap={0} bottom={36} grow>
        <StepHeader back="/onboarding/region" />
        <svg viewBox="0 0 120 70" width="120" height="70" aria-hidden="true" style={{ marginTop: 40 }}>
          <path d="M12 62A48 48 0 0 1 108 62" fill="none" stroke="var(--sea)" strokeWidth="12" strokeLinecap="round" />
          <circle cx="94" cy="28" r="12" fill="var(--mango)" />
        </svg>
        <h1 className="screen-title screen-title--lg" style={{ margin: '20px 0 8px' }}>
          Is this correct?
        </h1>
        <p className="confirm__lede">{describeProfile(profile)}</p>
        <InfoList rows={rows} />
        <div className="confirm__footer push-end">
          <Button to="/mentors" block>
            Yes, find my mentors
          </Button>
          <p className="confirm__note">You can change this later in your profile.</p>
        </div>
      </ScreenContent>
    </Screen>
  )
}
