import { STEPS } from '../types/thinking'

export function Landing({ onStart }: { onStart: () => void }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-8 px-6 py-16">
      <div className="space-y-4 text-center">
        <h1 className="font-mincho text-4xl font-bold tracking-wide text-ink">思考道場</h1>
        <p className="text-sm leading-relaxed text-ink/70 sm:text-base">
          「AIが答えを教える」の逆張り。
          <br />
          ユーザーが自分の頭で考え、AIは採点とヒントだけを返すコーチ役に徹する、
          <br />
          問題解決思考のトレーニングアプリ。
        </p>
      </div>

      <ol className="flex flex-wrap items-center justify-center gap-2 text-sm">
        {STEPS.map((step, i) => (
          <li key={step.id} className="flex items-center gap-2">
            <span className="flex flex-col items-center rounded-lg border-2 border-ink/15 bg-washi px-3 py-2">
              <span className="font-mincho text-lg">{step.kanji}</span>
              <span className="text-xs text-ink/60">{step.title}</span>
            </span>
            {i < STEPS.length - 1 && (
              <span aria-hidden="true" className="text-ink/30">
                →
              </span>
            )}
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={onStart}
        className="mx-auto rounded-lg border-2 border-hanko bg-hanko px-8 py-3 font-mincho text-lg font-bold text-washi motion-safe:transition-colors hover:bg-hanko/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hanko"
      >
        稽古を始める
      </button>
    </main>
  )
}
