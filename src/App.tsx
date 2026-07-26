import { useState } from 'react'
import { createHashRouter, RouterProvider } from 'react-router-dom'
import { Landing } from './components/Landing'
import { StepRail } from './components/StepRail'
import { FeedbackCard } from './components/FeedbackCard'
import { OverallCard } from './components/OverallCard'
import { evaluateOverall, evaluateStep } from './lib/coach'
import { STEPS, type OverallFeedback, type PriorStep, type StepFeedback } from './types/thinking'

function ThinkingDojo() {
  const [started, setStarted] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [entries, setEntries] = useState<Record<number, string>>({})
  const [feedbacks, setFeedbacks] = useState<Record<number, StepFeedback>>({})
  const [passed, setPassed] = useState<Record<number, boolean>>({})
  const [overall, setOverall] = useState<OverallFeedback | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const step = STEPS.find((s) => s.id === currentStep)!
  const text = entries[currentStep] ?? ''
  const isFinal = currentStep === 6

  function handleReset() {
    setStarted(false)
    setCurrentStep(1)
    setEntries({})
    setFeedbacks({})
    setPassed({})
    setOverall(null)
    setLoading(false)
    setError(null)
  }

  function handleSelectStep(id: number) {
    setError(null)
    setCurrentStep(id)
  }

  function handleTextChange(value: string) {
    setEntries((prev) => ({ ...prev, [currentStep]: value }))
  }

  async function handleEvaluate() {
    setLoading(true)
    setError(null)
    try {
      if (isFinal) {
        const allSteps: PriorStep[] = STEPS.map((s) => ({
          id: s.id,
          kanji: s.kanji,
          title: s.title,
          text: entries[s.id] ?? '',
        }))
        const result = await evaluateOverall(allSteps)
        setOverall(result)
        setPassed((prev) => ({ ...prev, [currentStep]: true }))
      } else {
        const priorSteps: PriorStep[] = STEPS.filter((s) => passed[s.id]).map((s) => ({
          id: s.id,
          kanji: s.kanji,
          title: s.title,
          text: entries[s.id] ?? '',
        }))
        const result = await evaluateStep(step, text, priorSteps)
        setFeedbacks((prev) => ({ ...prev, [currentStep]: result }))
        if (result.verdict === 'pass') {
          setPassed((prev) => ({ ...prev, [currentStep]: true }))
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : '評価に失敗しました。')
    } finally {
      setLoading(false)
    }
  }

  if (!started) {
    return <Landing onStart={() => setStarted(true)} />
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-6 sm:flex-row sm:gap-8 sm:px-8">
      <aside className="sm:w-48 sm:shrink-0">
        <StepRail
          steps={STEPS}
          currentStep={currentStep}
          passed={passed}
          onSelect={handleSelectStep}
        />
      </aside>

      <main className="flex-1 space-y-6 pb-16">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mincho text-6xl leading-none text-ink/10" aria-hidden="true">
              {step.kanji}
            </p>
            <h2 className="font-mincho text-2xl font-bold">{step.title}</h2>
            <p className="text-sm text-ink/60">{step.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="shrink-0 rounded border border-ink/20 px-3 py-1.5 text-xs text-ink/60 motion-safe:transition-colors hover:border-hanko/60 hover:text-hanko focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hanko"
          >
            最初からやり直す
          </button>
        </header>

        <ul className="space-y-1 text-sm text-ink/70">
          {step.guides.map((g, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden="true">・</span>
              <span>{g}</span>
            </li>
          ))}
        </ul>

        <textarea
          value={text}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder={step.placeholder}
          rows={6}
          aria-label={`${step.title}の記述`}
          className="w-full rounded-lg border-2 border-ink/20 bg-washi/60 p-3 text-sm leading-relaxed motion-safe:transition-colors focus:outline-none focus-visible:border-hanko focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hanko"
        />

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={loading || text.trim().length === 0}
            onClick={handleEvaluate}
            className="rounded-lg border-2 border-hanko bg-hanko px-6 py-2 font-mincho font-bold text-washi motion-safe:transition-colors hover:bg-hanko/90 disabled:cursor-not-allowed disabled:border-ink/20 disabled:bg-ink/10 disabled:text-ink/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hanko"
          >
            {isFinal ? '総評をもらう' : '評価してもらう'}
          </button>
          {loading && (
            <span
              role="status"
              aria-label="評価中"
              className="h-5 w-5 animate-spin rounded-full border-2 border-hanko/30 border-t-hanko motion-reduce:animate-none"
            />
          )}
        </div>

        {error && (
          <p
            role="alert"
            className="rounded border-2 border-revise bg-revise/10 p-3 text-sm text-revise-ink"
          >
            {error}
          </p>
        )}

        {isFinal && overall ? (
          <OverallCard feedback={overall} />
        ) : (
          feedbacks[currentStep] && <FeedbackCard feedback={feedbacks[currentStep]} />
        )}
      </main>
    </div>
  )
}

const router = createHashRouter([{ path: '/', element: <ThinkingDojo /> }])

function App() {
  return <RouterProvider router={router} />
}

export default App
