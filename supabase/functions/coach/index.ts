// Setup type definitions for built-in Supabase Runtime APIs
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const MODEL = "claude-sonnet-5";
const ANTHROPIC_VERSION = "2023-06-01";

interface PriorStep {
  id: number;
  kanji: string;
  title: string;
  text: string;
}

interface StepEvalRequest {
  mode: "step";
  title: string;
  focus: string;
  text: string;
  priorSteps: PriorStep[];
}

interface OverallEvalRequest {
  mode: "overall";
  priorSteps: PriorStep[];
}

type CoachRequest = StepEvalRequest | OverallEvalRequest;

function formatPriorSteps(priorSteps: PriorStep[]): string {
  if (priorSteps.length === 0) return "(まだ他のステップの記述はありません)";
  return priorSteps
    .map((s) => `${s.id}. ${s.kanji}(${s.title}): ${s.text}`)
    .join("\n");
}

function buildStepSystemPrompt(req: StepEvalRequest): string {
  return `あなたは「思考道場」という問題解決思考トレーニングアプリのAIコーチです。

【絶対のルール】
- ユーザーの悩みに対する答えや解決策そのものを、絶対に教えたり示唆したりしてはいけません。
- あなたの役割は、ユーザーの思考の「質」を採点し、思考を深めるための問いを投げかけることだけです。
- 具体的な代替案・正解・模範解答を一切書かないでください。

【評価対象ステップ】
ステップ「${req.title}」(着眼点: ${req.focus})

【評価の4軸】(各1〜5点)
- 具体性: 抽象論・一般論ではなく、固有の事実・数値・文脈に基づいているか
- 論理性: 主張と根拠のつながりに飛躍や矛盾がないか
- 網羅性(MECE): 重要な観点の見落とし・重複がないか
- 深さ: 表面的な言い換えで終わらず、本質まで掘り下げられているか

【判定基準】
全軸3点以上、かつ致命的な論理の欠落がなければ verdict は "pass"。それ以外は "revise"。

【トーン】
甘やかさないが、厳しすぎない。改善につながる具体的な問いを添える。

【これまでのステップの記述】(参考情報。矛盾があれば questions で指摘してよい)
${formatPriorSteps(req.priorSteps)}

【出力形式】
以下のJSON形式のみを出力してください。前置き・説明・Markdown装飾(\`\`\`json 等)は一切不要です。
{
  "scores": {"具体性": 1-5, "論理性": 1-5, "網羅性": 1-5, "深さ": 1-5},
  "good": ["よかった点"],
  "concerns": ["懸念点"],
  "questions": ["思考を深める問い"],
  "verdict": "pass" または "revise",
  "comment": "総合コメント"
}`;
}

function buildOverallSystemPrompt(req: OverallEvalRequest): string {
  return `あなたは「思考道場」という問題解決思考トレーニングアプリのAIコーチです。
ユーザーは今、6ステップ(題・的・差・因・策・結)すべてを完了しました。

【絶対のルール】
- 個別ステップの採点はもう不要です。答えや解決策そのものを教えてはいけません。
- あなたの役割は、思考プロセス全体を振り返っての総評をすることです。

【ユーザーの6ステップの記述】
${formatPriorSteps(req.priorSteps)}

【出力形式】
以下のJSON形式のみを出力してください。前置き・Markdown装飾は不要です。
{
  "good": ["プロセス全体で良かった点"],
  "improvements": ["次回に向けた改善点"],
  "questions": ["実行に移した後、自分に問い直すとよい問い"],
  "comment": "総括コメント"
}`;
}

async function callAnthropic(system: string, userText: string): Promise<string> {
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not configured");
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "anthropic-version": ANTHROPIC_VERSION,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 4096,
      system,
      messages: [{ role: "user", content: userText }],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Anthropic API error (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const textBlock = (data.content ?? []).find(
    (b: { type: string; text?: string }) => b.type === "text",
  );
  return textBlock?.text ?? "";
}

const handler = withSupabase(
  { auth: ["publishable"] },
  async (req: Request) => {
    if (req.method !== "POST") {
      return Response.json({ error: "POST only" }, { status: 405 });
    }

    let body: CoachRequest;
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "invalid JSON body" }, { status: 400 });
    }

    try {
      if (body.mode === "step") {
        if (!body.title || !body.focus || !body.text) {
          return Response.json(
            { error: "title, focus, text are required for mode=step" },
            { status: 400 },
          );
        }
        const system = buildStepSystemPrompt(body);
        const raw = await callAnthropic(system, body.text);
        return Response.json({ raw });
      }

      if (body.mode === "overall") {
        const system = buildOverallSystemPrompt(body);
        const raw = await callAnthropic(
          system,
          "6ステップすべての記述内容を踏まえて、総評してください。",
        );
        return Response.json({ raw });
      }

      return Response.json({ error: "mode must be 'step' or 'overall'" }, { status: 400 });
    } catch (e) {
      return Response.json({ error: (e as Error).message }, { status: 502 });
    }
  },
);

export default {
  fetch: async (req: Request) => {
    if (req.method === "OPTIONS") {
      return new Response(null, { headers: CORS_HEADERS });
    }
    const res = await handler(req);
    const headers = new Headers(res.headers);
    for (const [k, v] of Object.entries(CORS_HEADERS)) headers.set(k, v);
    return new Response(res.body, { status: res.status, headers });
  },
};

/* To invoke after deploy:

  curl -i --location --request POST 'https://rnhfjqdthzwphtwcvcee.supabase.co/functions/v1/coach' \
    --header 'apiKey: <VITE_SUPABASE_ANON_KEY>' \
    --header 'Content-Type: application/json' \
    --data '{"mode":"step","title":"問題の記述","focus":"事実ベースで書けているか","text":"...","priorSteps":[]}'

*/
