import type { OverallFeedback, PriorStep, Step, StepFeedback } from '../types/thinking'

const FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/coach`

function stripJsonFence(raw: string): string {
  const trimmed = raw.trim()
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/)
  return fenced ? fenced[1] : trimmed
}

async function callCoach(body: unknown): Promise<string> {
  const res = await fetch(FUNCTION_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const errBody = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(errBody?.error ?? `評価サーバーへの接続に失敗しました（${res.status}）`)
  }

  const data = (await res.json()) as { raw: string }
  return data.raw
}

export async function evaluateStep(
  step: Step,
  text: string,
  priorSteps: PriorStep[],
): Promise<StepFeedback> {
  const raw = await callCoach({
    mode: 'step',
    title: step.title,
    focus: step.focus,
    text,
    priorSteps,
  })
  return JSON.parse(stripJsonFence(raw)) as StepFeedback
}

export async function evaluateOverall(priorSteps: PriorStep[]): Promise<OverallFeedback> {
  const raw = await callCoach({ mode: 'overall', priorSteps })
  return JSON.parse(stripJsonFence(raw)) as OverallFeedback
}
