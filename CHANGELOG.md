# 変更履歴

このプロジェクトの主な変更点を記録する。
書式は [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に、
バージョン番号は [セマンティックバージョニング](https://semver.org/lang/ja/) に従う。

分類は `Added`（追加）/ `Changed`（変更）/ `Deprecated`（非推奨）/
`Removed`（削除）/ `Fixed`（修正）/ `Security`（セキュリティ）を使う。

---

## [Unreleased]

### Added

- 「思考道場」アプリ本体を実装。問題解決思考の6ステップ（題・的・差・因・策・結）を
  順に解放しながら記述し、AIコーチが具体性・論理性・網羅性・深さの4軸で採点、
  最終ステップ通過後はプロセス全体の総評モードに切り替わる。バックエンドは
  Supabase Edge Function（`supabase/functions/coach`）が Anthropic API
  （`claude-sonnet-5`）へのプロキシとして機能し、APIキーはフロントエンドに
  一切露出しない構成にした。実際にデプロイし、Anthropic APIへの実リクエストで
  pass/revise 双方の判定と最終総評が正しく返ることを確認済み。
- Supabase CLI を devDependency として追加し、`supabase init` / `supabase link`
  を実行して検証用プロジェクトとリンク。`supabase gen types typescript --linked`
  で `src/types/database.ts` を生成結果に置き換え（`docs/SETUP.md` §8）。
  まだテーブルを作成していないため、現時点では空スキーマの型のみ。

### Changed

- `CLAUDE.md` §3 に「ブランチ保護の方式」を追加し、`main` / `develop` の保護を
  GitHub の Branch protection rules / Rulesets ではなく運用ルールのみで担保する
  方針に変更。
- `docs/SETUP.md` §2 のブランチ保護ルール設定手順を削除し、上記方針に合わせて
  Pull Request 運用・CI が保護ルールなしでも機能する旨に修正。

### Fixed

---

## [0.2.0] - 2026-07-26

### Added

- Supabase Pro プラン以上向けに、Branching 機能を使った初回セットアップ手順
  （`docs/SETUP.md` §4-B）を追加。

### Changed

- Supabase Free プラン向けの初回セットアップ手順を、本番・検証を1プロジェクトで
  共用する構成に整理（`docs/SETUP.md` §4-A）。
- `CLAUDE.md` §7 と `.claude/skills/supabase-migration/SKILL.md` を、
  Free/Pro プランでの Supabase 環境構成の違いに合わせて更新。

### Fixed

- ブランチ保護ルール設定時、CI を一度も実行していないと `CI / verify` が
  ステータスチェックの候補に出ない問題への対処手順を追記（`docs/SETUP.md` §2）。
- ローカル環境構築手順・`.env.example` に残っていた「検証用プロジェクト」という
  単一プロジェクト前提の表現を、Free/Pro 分岐後の内容に合わせて修正。

---

## [0.1.0] - YYYY-MM-DD

### Added

- プロジェクトの初期構成を作成。

---

[Unreleased]: https://github.com/<GITHUB_USER>/<REPO_NAME>/compare/v0.2.0...develop
[0.2.0]: https://github.com/<GITHUB_USER>/<REPO_NAME>/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/<GITHUB_USER>/<REPO_NAME>/releases/tag/v0.1.0
