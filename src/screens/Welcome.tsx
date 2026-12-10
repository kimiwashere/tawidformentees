import { Button, Lockup, Screen, ScreenContent } from '../components'
import './onboarding.css'

export function Welcome() {
  return (
    <Screen tone="sea" className="welcome">
      <svg className="welcome__arc" viewBox="0 0 390 420" aria-hidden="true">
        <path d="M-40 400A235 235 0 0 1 430 400" fill="none" stroke="var(--arc-on-sea)" strokeWidth="44" strokeLinecap="round" />
        <circle cx="361" cy="234" r="30" fill="#F4A93B" />
      </svg>
      <ScreenContent top={72} bottom={40} gap={0} grow>
        <Lockup width={40} arc="var(--shell)" dot="#F4A93B" fontSize={26} />
        <div className="welcome__copy push-end">
          <h1 className="welcome__title">Someone has already made the crossing.</h1>
          <p className="welcome__lede">
            Tawid is the digital immigrant network. Talk to people who moved before you, and find your people once you land.
          </p>
          <div className="welcome__actions">
            <Button to="/onboarding/role" variant="mango" block>
              Connect with a mentor
            </Button>
            <Button to="/forum" variant="on-sea" block>
              I already have an account
            </Button>
          </div>
        </div>
      </ScreenContent>
    </Screen>
  )
}
