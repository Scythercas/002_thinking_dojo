import type { StepScores } from '../types/thinking'

const AXES: (keyof StepScores)[] = ['具体性', '論理性', '網羅性', '深さ']

export function ScoreBar({ scores }: { scores: StepScores }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
      {AXES.map((axis) => (
        <div key={axis}>
          <dt className="font-mincho text-sm text-ink/70">{axis}</dt>
          <dd className="mt-1 flex gap-1" aria-label={`${axis}: ${scores[axis]} / 5`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full ${
                  n <= scores[axis] ? 'bg-hanko' : 'bg-ink/15'
                }`}
              />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}
