# 未対応事項

コミットメッセージに `[TODO]` を書かず、ここに記録する。
規模が大きいもの・他者と共有すべきものは GitHub Issues に切り出し、ここにはリンクを残す。

書式: `- [ ] <内容>（<起票日>）` / 完了したら削除する（履歴は CHANGELOG.md 側に残る）

---

## 対応必須（リリース前に解消すること）

- [ ] GitHub Actions の Variables（`PROD_SUPABASE_URL` / `PROD_SUPABASE_ANON_KEY` /
      `DEV_SUPABASE_URL` / `DEV_SUPABASE_ANON_KEY`）が未設定。設定しないまま push すると
      `deploy.yml` が空の接続情報でビルドしてしまう（`docs/SETUP.md` §5）（2026-07-26）
- [ ] Supabase の Authentication > URL Configuration（Site URL / Redirect URLs）が
      設定済みか未確認。本番・検証両方のオリジンの登録が必要（`docs/SETUP.md` §4-A）（2026-07-26）

## 対応したい（優先度中）

- [ ] Supabase CLI 未導入のため `supabase gen types typescript` が実行できず、
      `src/types/database.ts` がプレースホルダ型のまま（`docs/SETUP.md` §8）（2026-07-26）
- [ ] `supabase/` ディレクトリ（`supabase init`）が未作成。マイグレーション管理を
      始める際に必要（2026-07-26）

## 検討中 / 保留

- [ ] 例: ダークモード対応の可否（2026-01-01）

## 既知の制約（対応しない判断をしたもの）

- 例: IE は非対応。
