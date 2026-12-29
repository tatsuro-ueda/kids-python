# AGENTS.md

## tn-close 後の退避（送信箱方式・2026-07-13）

- `P0`: この repo で tasknote を `tn-close` したら、`done/` サブフォルダへは移さず、shared helper で送信箱へ出す：
  ```bash
  cd ~/online-python
  uv run --no-project --with pyyaml python3 \
    ~/.local/share/chezmoi/shared/llm-wiki-core/python/llm_wiki_tasknote_ship_helper.py \
    "todos/<閉じたノート>.md"
  ```
- `P0`: `status: done` → `todos/files-to-fetch/`（git管理外の送信箱）へ移動し、元ファイルは残さない。知識の正本は business-docs の llm-wiki に一本化する（SSoT）。
- `P0`: `status: wont` → `todos/wont/` へローカル退避する（知識価値が無いので送らない）。
- `P0`: 送信箱の中身を手で消さない。business-docs 側の fetch が回収し、bd での commit 確認後に自動で消える。
- 理由: bdのllm-wikiを全マシンの頭脳として鍛えるため、完了ノートの知見はすべてbdへ集約する。

## 開発レビューで読む章

- 単独の開発ノートでは、まず `uv run --no-project python3 ~/.claude/skills/tasknote/scripts/copy_parent_review.py --note "ノートのパス" --list-sections` で「読むとき」を見る。
- 変更が及ぶ章と迷う章はすべて開く。実装・テスト・仕様書・開発手順を直すときはC章を毎回読む。起動時の言語判定はA・C・D章、言語ボタンの大きさはサイト共通も確認する。
- 共有の tasknote 手順「章を選ぶ」に沿って、対象外の章だけ `--skip-section '章=理由'` を付けて一覧と設計レビューを作る。サイト共通の指定は `site`。問いが気になったら根拠の原文とテストを開き、最終レビュー前に実際の差分で範囲を見直す。
- 章の説明は `.tasknote.toml` で管理する。説明が読めなければ全項目を確認する。
