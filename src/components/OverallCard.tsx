import type { OverallFeedback } from '../types/thinking'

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

export function OverallCard({ feedback }: { feedback: OverallFeedback }) {
  return (
    <section
      aria-live="polite"
      className="space-y-4 rounded-lg border-2 border-hanko bg-hanko/5 p-5 motion-safe:transition-colors"
    >
      <h3 className="font-mincho text-lg font-bold text-hanko">総評</h3>

      <List label="良かった点" items={feedback.good} />
      <List label="次回への改善点" items={feedback.improvements} />
      <List label="実行後に自問すべき問い" items={feedback.questions} />

      <p className="border-t border-ink/10 pt-3 text-sm leading-relaxed">{feedback.comment}</p>
    </section>
  )
}
