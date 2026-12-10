import { IconButton } from './IconButton'
import './StepHeader.css'

/** Back button + segmented progress for onboarding. */
export function StepHeader({ back, step, total }: { back: string; step?: number; total?: number }) {
  return (
    <div className="step-header">
      <IconButton to={back} icon="back" label="Back" strokeWidth={1.9} />
      {step !== undefined && total !== undefined && (
        <>
          <div
            className="step-header__bar"
            role="progressbar"
            aria-label="Onboarding progress"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={step}
            aria-valuetext={`Step ${step} of ${total}`}
          >
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className="step-header__seg" data-done={i < step || undefined} />
            ))}
          </div>
          <span className="step-header__count" aria-hidden="true">
            {step}/{total}
          </span>
        </>
      )}
    </div>
  )
}
