export interface Step {
  id: number
  kanji: string
  title: string
  subtitle: string
  guides: string[]
  placeholder: string
  focus: string
}

export interface StepScores {
  具体性: number
  論理性: number
  網羅性: number
  深さ: number
}

export interface StepFeedback {
  scores: StepScores
  good: string[]
  concerns: string[]
  questions: string[]
  verdict: 'pass' | 'revise'
  comment: string
}

export interface OverallFeedback {
  good: string[]
  improvements: string[]
  questions: string[]
  comment: string
}

export interface PriorStep {
  id: number
  kanji: string
  title: string
  text: string
}

export const STEPS: Step[] = [
  {
    id: 1,
    kanji: '題',
    title: '問題の記述',
    subtitle: '困りごとを、事実だけで書く',
    guides: [
      '実際に何が起きているか？（数字や固有名詞を使って）',
      'いつから、どのくらいの頻度で起きているか？',
      '解釈や感想ではなく、観測できる事実だけを書けているか？',
    ],
    placeholder:
      '例）先月から、週次定例の資料作成に平均3時間かかっており、担当者が期限当日の深夜に提出することが3回続いている。',
    focus:
      '解釈・感想・評価語（「良くない」「困る」等）を含まず、事実（数値・頻度・固有名詞）だけで記述できているか',
  },
  {
    id: 2,
    kanji: '的',
    title: '目的の再確認',
    subtitle: 'なぜそれを解決したいのか、掘り下げる',
    guides: [
      'なぜそれを解決したいのか？（Whyを2〜3回繰り返す）',
      'それが解決すると、誰が何を得られるのか？',
      '本当に解くべき上位の目的は何か？',
    ],
    placeholder:
      '例）資料作成の時間を減らしたい → なぜなら残業を減らしたいから → なぜなら他の重要業務に時間を割きたいから。上位目的は「重要業務への時間配分を増やすこと」。',
    focus: 'Whyを重ねて上位目的まで掘り下げられているか、手段と目的を混同していないか',
  },
  {
    id: 3,
    kanji: '差',
    title: '理想と現実',
    subtitle: '理想の状態と、今の状態のギャップを測る',
    guides: [
      '理想の状態を、測定可能な言葉で表すと？',
      '現状は理想と比べて具体的に何が・どれだけ違うか？',
      'そのギャップは誰にとって、どの程度のインパクトがあるか？',
    ],
    placeholder:
      '例）理想は資料作成が1時間以内で終わること。現状は平均3時間かかっており、理想との差は2時間/週。年間で約100時間の差になる。',
    focus: '理想が測定可能な形で定義され、現状との差（ギャップ）が定量的・具体的に示されているか',
  },
  {
    id: 4,
    kanji: '因',
    title: '原因の洗い出し',
    subtitle: 'ギャップの原因を、モレなく分解する',
    guides: [
      'ギャップを生んでいる原因を、思いつく限り洗い出すと？',
      'それらの原因はダブりや抜けがないように整理できているか？（MECE）',
      '挙げた原因の中で、最も根本的な原因（真因）はどれか？',
    ],
    placeholder:
      '例）原因は(1)テンプレートが毎回自作、(2)必要データの収集に時間がかかる、(3)承認者からの差し戻しが多い。中でも真因は(2)のデータ収集プロセスが手作業である点。',
    focus: '原因がMECEに分解され、表面的な原因で止まらず真因まで掘り下げられているか',
  },
  {
    id: 5,
    kanji: '策',
    title: '解決策の検討',
    subtitle: '原因ごとに打ち手を出し、比較する',
    guides: [
      'それぞれの原因に対して、考えられる打ち手は？（複数出す）',
      '各打ち手の効果・実現コスト・実現しやすさはどうか？',
      '比較した結果、最も優先すべき打ち手はどれか？',
    ],
    placeholder:
      '例）真因（データ収集の手作業）に対し、(a)自動集計スクリプトの導入、(b)担当者を増やす、(c)収集項目を減らす、を比較。効果とコストの観点で(a)が最優先。',
    focus: '原因ごとに複数の打ち手が出ており、効果・コスト・実現性で比較評価できているか',
  },
  {
    id: 6,
    kanji: '結',
    title: '結論',
    subtitle: '採用案・理由・実行者・期限を一言で決める',
    guides: [
      '最終的に採用する案は何か？',
      'なぜその案を選んだのか（比較した中での決め手）？',
      '誰が、いつまでに実行するのか？',
    ],
    placeholder:
      '例）採用案は自動集計スクリプトの導入。効果とコストのバランスが最も良いため。担当は自分、来月末までに試作版を用意する。',
    focus:
      '採用案・理由・実行者・期限が一言で明確に示されているか、これまでのステップと整合しているか',
  },
]
