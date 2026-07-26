import type { StepFeedback } from '../types/thinking'
import { ScoreBar } from './ScoreBar'

function List({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null
  return (
    <div>
      <h4 className="font-mincho text-sm font-bold text-ink/80">{label}</h4>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export function FeedbackCard({ feedback }: { feedback: StepFeedback }) {
  const isPass = feedback.verdict === 'pass'

  return (
    <section
      aria-live="polite"
      className={`space-y-4 rounded-lg border-2 p-5 motion-safe:transition-colors ${
        isPass ? 'border-pass bg-pass/5' : 'border-revise bg-revise/5'
      }`}
    >
      <h3
        className={`font-mincho text-lg font-bold ${isPass ? 'text-pass-ink' : 'text-revise-ink'}`}
      >
        {isPass ? '合格' : '要改善'}
      </h3>

      <ScoreBar scores={feedback.scores} />

      <List label="良かった点" items={feedback.good} />
      <List label="懸念点" items={feedback.concerns} />
      <List label="思考を深める問い" items={feedback.questions} />

      <p className="border-t border-ink/10 pt-3 text-sm leading-relaxed">{feedback.comment}</p>
    </section>
  )
}
