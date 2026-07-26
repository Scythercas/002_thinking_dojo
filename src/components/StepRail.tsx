import type { Step } from '../types/thinking'

type StepStatus = 'locked' | 'open' | 'active' | 'done'

function getStatus(step: Step, currentStep: number, passed: Record<number, boolean>): StepStatus {
  if (step.id === currentStep) return 'active'
  if (passed[step.id]) return 'done'
  const priorAllPassed = Array.from({ length: step.id - 1 }, (_, i) => i + 1).every(
    (id) => passed[id],
  )
  return priorAllPassed ? 'open' : 'locked'
}

const STATUS_STYLES: Record<StepStatus, string> = {
  locked: 'border-ink/10 bg-ink/5 text-ink/30 cursor-not-allowed',
  open: 'border-ink/20 bg-washi text-ink/80 hover:border-hanko/60',
  active: 'border-hanko bg-hanko/10 text-hanko',
  done: 'border-pass/60 bg-pass/10 text-pass-ink',
}

export function StepRail({
  steps,
  currentStep,
  passed,
  onSelect,
}: {
  steps: Step[]
  currentStep: number
  passed: Record<number, boolean>
  onSelect: (id: number) => void
}) {
  return (
    <nav aria-label="思考ステップ" className="flex gap-2 overflow-x-auto pb-2 sm:flex-col sm:pb-0">
      {steps.map((step) => {
        const status = getStatus(step, currentStep, passed)
        const locked = status === 'locked'
        return (
          <button
            key={step.id}
            type="button"
            disabled={locked}
            aria-current={status === 'active' ? 'step' : undefined}
            onClick={() => onSelect(step.id)}
            className={`flex shrink-0 items-center gap-3 rounded-lg border-2 px-3 py-2 text-left motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hanko sm:shrink ${STATUS_STYLES[status]}`}
          >
            <span className="font-mincho text-xl" aria-hidden="true">
              {step.kanji}
            </span>
            <span className="hidden text-sm sm:inline">{step.title}</span>
            {status === 'done' && (
              <span className="ml-auto hidden text-pass-ink sm:inline" aria-hidden="true">
                済
              </span>
            )}
          </button>
        )
      })}
    </nav>
  )
}
